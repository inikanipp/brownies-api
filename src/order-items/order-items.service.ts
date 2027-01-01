import { Injectable } from '@nestjs/common';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class OrderItemsService {
  constructor(private readonly prisma: PrismaService) { }

  // ============================ create ================================
  async create(createOrderItemDto: CreateOrderItemDto) {
     
  }


  // ============================== create many ================================
  async createMany(data: CreateOrderItemDto[]) {
    await this.prisma.orderItem.createMany({
        data: data.map(item => ({
            productId: item.product_id,
            quantity: item.quantity,
            priceAtOrder: item.price,
            orderId: item.order_id
        }))
    });

    return {
      message : "Order items created successfully",
      data : data
    }
  }

  findAll() {
    return `This action returns all orderItems`;
  }

  findOne(id: number) {
    return `This action returns a #${id} orderItem`;
  }

  update(id: number, updateOrderItemDto: UpdateOrderItemDto) {
    return `This action updates a #${id} orderItem`;
  }

  remove(id: number) {
    return `This action removes a #${id} orderItem`;
  }


  async removeByOrderId(id : string){
    await this.prisma.orderItem.updateMany({
      where : {
        orderId : id,
        deletedAt : null
      },
      data : {
        deletedAt : new Date()
      }
    })
  }
}
