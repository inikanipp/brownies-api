import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from '../users/users.service.js';
import { ProductsService } from '../products/products.service.js';
import { OrderItemsService } from '../order-items/order-items.service.js';
import { DailySlotsService } from '../daily-slots/daily-slots.service.js';

@Injectable()
export class OrdersService {

  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UsersService,
    private readonly productsService: ProductsService,
    private readonly orderItemService: OrderItemsService,
    private readonly dailySlotService : DailySlotsService
  ){}



  // ============================= create ===================================
  async create(createOrderDto: CreateOrderDto, pickupDate : string) {
    await this.userService.findOneById(createOrderDto.userId)

    const products = createOrderDto.products;

    const findProduct = await this.productsService.findProductByIds(products.map(product => product.productId))

    if (findProduct.length != products.length) {
      throw new NotFoundException('Product Tidak Ada')
    }

    const findDailySlot = await this.dailySlotService.findByProductIds(products.map(product=>product.productId), pickupDate)
    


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
        orderId: order.id,
        productId: product.productId,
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
  async findAll(limit : number = 10, page : number = 1) {
    const skip = (page - 1) * limit
    const where = {
      deletedAt :  null
    }


    const [data, total]= await Promise.all([
      this.prisma.order.findMany({
        where,
        skip,
        take : limit,
        orderBy : {
          createdAt : 'desc'
        },
        omit : {
          deletedAt : true,
          updatedAt : true,
          userId : true
        }
      }),
      this.prisma.order.count({
        where
      })
    ]);

    const totalPage = Math.ceil(total/limit)


    return {
      data,
      metadata : {
        page,
        limit,
        lastPage : totalPage,
        currentPage : page
      }
    }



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
          orderId: id,
          productId: product.productId,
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
