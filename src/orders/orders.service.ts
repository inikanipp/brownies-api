import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from '../users/users.service.js';
import { ProductsService } from '../products/products.service.js';
import { OrderItemsService } from '../order-items/order-items.service.js';

@Injectable()
export class OrdersService {

  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UsersService,
    private readonly productsService: ProductsService,
    private readonly orderItemService: OrderItemsService,
  ){}



  // ============================= create ===================================
  async create(createOrderDto: CreateOrderDto) {
    await this.userService.findOneById(createOrderDto.userId)

    const products = createOrderDto.products;

    const findProduct = await this.productsService.findProductByIds(products.map(product => product.productId))

    if (findProduct.length != products.length) {
      throw new NotFoundException('Product Tidak Ada')
    }

    const order = await this.prisma.order.create({
      data: {
        userId: createOrderDto.userId,
        customerName: createOrderDto.customerName,
        customerPhone: createOrderDto.customerPhone,
        notes: createOrderDto.notes,
        totalPrice : 0,
        status: 'PENDING_DP',
        dpAmount : 0,
        pickupDate : createOrderDto.pickupDate ? new Date(createOrderDto.pickupDate) : new Date()
      }
    });

    await this.orderItemService.createMany(
      createOrderDto.products.map(product => ({
        order_id: order.id,
        product_id: product.productId,
        quantity: product.quantity,
        price: product.price
      }))
    );

    return {
      message : "Pesanan berhasil dibuat",
      status : 201,
      data : order
    }
  }

  // ============================= find all =============================
  findAll() {
    return `This action returns all orders`;
  }

  // ============================== find one by id ==========================
  async findOneById(id: string) {
    const findOrder = await this.prisma.order.findUnique({
      where : {
        id : id,
        deletedAt : null
      }
    });

    if (!findOrder) {
      throw new NotFoundException("Order is not found !")
    }
  }


  // =============================== update by id ===================================
  async update(id: string, updateOrderDto: UpdateOrderDto) {
      await this.findOneById(id)

      const { products, pickupDate, ...orderData } = updateOrderDto;

      if (!products) {
        throw new ForbiddenException("Add your product")
      }

      await this.orderItemService.removeByOrderId(id);

      await Promise.all([
        this.prisma.order.update({
        where : {
          id : id
        },
        data : {
          ...orderData
        }
      }),
      this.orderItemService.createMany(
        products.map(product=>({
          order_id: id,
          product_id: product.productId,
          quantity: product.quantity,
          price: product.price
        }))
      )
      ])

      return {
        message : "success upddate your orders !"
      }
  }


  // ====================================== delete =================================
  async remove(id: string) {
    await this.findOneById(id)

    await this.prisma.order.update({
      where : {
        id : id
      },
      data : {
        deletedAt : new Date()
      }
    })
  }
}
