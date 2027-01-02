import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDailySlotDto } from './dto/create-daily-slot.dto.js';
import { UpdateDailySlotDto } from './dto/update-daily-slot.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from '../products/products.service.js';
import { start } from 'repl';

@Injectable()
export class DailySlotsService {
  constructor(
    private readonly productsService: ProductsService,
    private readonly prisma: PrismaService
  ) { }


  // ============================= create ===========================================
  async create(createDailySlotDto: CreateDailySlotDto) {
    const findProduct = await this.productsService.findOneById(createDailySlotDto.productId);

    if (!findProduct) {
      throw new NotFoundException("Product is not found!")
    }

    if (createDailySlotDto.quota <= 0) {
      throw new ForbiddenException("Quota must be value greater than 0 !")
    }

    const dailySlot = await this.prisma.dailySlot.create({
      data: {
        ...createDailySlotDto,
        date: createDailySlotDto.date ? new Date(createDailySlotDto.date) : new Date()
      }
    })

    return {
      message: "success add daily slots",
      data: {
        id: dailySlot.id
      }
    }
  }

  // ============================= find all ===========================================
  async findAll(page: number = 1, limit: number = 10, search?: string, date?: string) {
    const skip = (page - 1) * limit
    const where: any = {
      deletedAt: null,
    };

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      where.date = {
        gte: startOfDay,
        lte: endOfDay,
      };
    }

    const [data, total] = await Promise.all([
      this.prisma.dailySlot.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc"
        },
        select: {
          id: true,
          date: true,
          sold: true,
          product: {
            select: {
              name: true,
              id: true,
              price: true,
              imageUrl: true
            }
          }
        }
      }),
      this.prisma.dailySlot.count({
        where: where
      })
    ])


    const totalPage = Math.ceil(total / limit)

    return {
      data: data,
      total,
      page,
      currentPage: page,
      lastPage: totalPage,
      limit
    }
  }

  // ============================= find one by id ===========================================
  async findOneById(id: string) {
    const findDailySlot = await this.prisma.dailySlot.findUnique({
      where: {
        id: id,
        deletedAt: null
      },
      select: {
        id: true,
        date: true,
        quota: true,
        sold: true,
        updatedAt: true,
        product: {
          select: {
            name: true,
            id: true,
            imageUrl: true
          }
        }
      }
    })

    if (!findDailySlot) {
      throw new NotFoundException("Daily Slot Tidak Di Temukan")
    }

    return findDailySlot
  }


  // ================================== find by product ids ====================================

  async findByProductIds(id: string[], date: string) {
    const targetDate = date ? new Date(date) : new Date

    const startDate = new Date(targetDate);
    startDate.setHours(0, 0, 0, 0)

    const endDate = new Date(targetDate);
    endDate.setHours(23, 59, 59, 999)

    const findProduct = await this.prisma.dailySlot.findMany({
      where: {
        productId: {
          in: id
        },
        deletedAt: null,
        date: {
          gte: startDate,
          lte: endDate
        }
      }
    })

    if (id.length != findProduct.length) {
      throw new NotFoundException("one or more products were not found in the catalog!")
    };

    return findProduct;
  }

  // ============================= update ===========================================
  async update(id: string, updateDailySlotDto: UpdateDailySlotDto) {
    await this.findOneById(id);

    await this.prisma.dailySlot.update({
      where: {
        id: id
      },
      data: {
        ...updateDailySlotDto,
        date: updateDailySlotDto.date ? new Date(updateDailySlotDto.date) : undefined
      }
    })

    return {
      success: true,
      message: "Daily Slot Berhasil Di Update"
    }
  }


  // ============================= delete ===========================================
  async remove(id: string) {
    await this.findOneById(id);

    await this.prisma.dailySlot.update({
      where: {
        id: id
      },
      data: {
        deletedAt: new Date()
      }
    })

    return {
      success: true,
      message: "Daily Slot Berhasil Di Hapus"
    }
  }
}