import { Injectable, NotFoundException } from '@nestjs/common';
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
    await this.userService.findOneById(createOrderDto.user_id)

    const products = createOrderDto.products;

    const findProduct = await this.productsService.findProductByIds(products.map(product => product.product_id))

    if (findProduct.length != products.length) {
      throw new NotFoundException('Product Tidak Ada')
    }

    const order = await this.prisma.order.create({
      data: {
        userId: createOrderDto.user_id,
        customerName: createOrderDto.customer_name,
        customerPhone: createOrderDto.customer_phone,
        notes: createOrderDto.note,
        totalPrice : 0,
        status: 'PENDING_DP',
        dpAmount : 0,
        pickupDate : createOrderDto.pickup_date ? new Date(createOrderDto.pickup_date) : new Date()
      }
    });

    await this.orderItemService.createMany(
      createOrderDto.products.map(product => ({
        order_id: order.id,
        product_id: product.product_id,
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

  // =============================
  findAll() {
    return `This action returns all orders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
