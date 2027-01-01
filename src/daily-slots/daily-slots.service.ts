import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDailySlotDto } from './dto/create-daily-slot.dto.js';
import { UpdateDailySlotDto } from './dto/update-daily-slot.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from '../products/products.service.js';

@Injectable()
export class DailySlotsService {
  constructor(
    private readonly productsService : ProductsService,
    private readonly prisma : PrismaService
  ){}


  // ============================= create ===========================================
  async create(createDailySlotDto: CreateDailySlotDto) {
    const findProduct = await this.productsService.findOneById(createDailySlotDto.productId);

    if(!findProduct){
      throw new NotFoundException("Produk Tidak Di Temukan")
    }


    const dailySlot =await this.prisma.dailySlot.create({
      data : {
        ...createDailySlotDto,
        date : createDailySlotDto.date ? new Date(createDailySlotDto.date) : new Date()
      }
    })

    return {
      message : "success add daily slots",
      data : {
        id : dailySlot.id
      }
    }
  }

  // ============================= find all ===========================================
  async findAll(page : number = 1, limit : number = 10, search? : string, date?: string) {
    const skip = (page - 1) * limit
    const where = {
      deletedAt : null,
      date : date ? new Date(date) : new Date()
    }

    const [data, total] = await Promise.all([
      this.prisma.dailySlot.findMany({
        where,
        skip,
        take : limit,
        orderBy : {
          createdAt : "desc"
        }
      }),
      this.prisma.dailySlot.count({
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

  // ============================= find one by id ===========================================
  async findOneById(id: string) {
    const findDailySlot = await this.prisma.dailySlot.findUnique({
      where : {
        id : id,
        deletedAt : null
      }
    })

    if(!findDailySlot){
      throw new NotFoundException("Daily Slot Tidak Di Temukan")
    }

    return findDailySlot
  }

  // ============================= update ===========================================
  async update(id: string, updateDailySlotDto: UpdateDailySlotDto) {
    await this.findOneById(id);

    await this.prisma.dailySlot.update({
      where : {
        id : id
      },
      data : updateDailySlotDto
    })

    return {
      success : true,
      message : "Daily Slot Berhasil Di Update"
    }
  }


  // ============================= delete ===========================================
  async remove(id: string) {
    await this.findOneById(id);

    await this.prisma.dailySlot.update({
      where : {
        id : id
      },
      data : {
        deletedAt : new Date()
      }
    })

    return {
      success : true,
      message : "Daily Slot Berhasil Di Hapus"
    }
  }
}
