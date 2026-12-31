import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDailySlotDto } from './dto/create-daily-slot.dto.js';
import { UpdateDailySlotDto } from './dto/update-daily-slot.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from '../products/products.service.js';

@Injectable()
export class DailySlotsService {
  constructor(
    private readonly productsService : ProductsService,
    private readonly PrismaService : PrismaService
  ){}

  async create(createDailySlotDto: CreateDailySlotDto) {
    const findProduct = await this.productsService.findOneById(createDailySlotDto.productId);

    if(!findProduct){
      throw new NotFoundException("Produk Tidak Di Temukan")
    }
  }

  findAll() {
    return `This action returns all dailySlots`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dailySlot`;
  }

  update(id: number, updateDailySlotDto: UpdateDailySlotDto) {
    return `This action updates a #${id} dailySlot`;
  }

  remove(id: number) {
    return `This action removes a #${id} dailySlot`;
  }
}
