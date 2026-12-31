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

  async findAll(page : number = 1, limit : number = 10, search? : string) {
    const skip = (page - 1) * limit
    const where = {
      deletedAt : null
    }

    const [data, total] = await Promise.all([
      this.PrismaService.dailySlot.findMany({
        where,
        skip,
        take : limit,
        orderBy : {
          createdAt : "desc"
        }
      }),
      this.PrismaService.dailySlot.count({
        where : where
      })
    ])


    const totalPage = Math.ceil(total/limit)

    return {
      data : data,
      total,
      page,
      currentPage : page,
      lastPage : totalPage,
      limit
    }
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
