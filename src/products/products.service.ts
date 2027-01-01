import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProductsService {

  constructor(private readonly prisma: PrismaService) { }

  // ================= CREATE ====================
  async create(createProductDto: CreateProductDto) {
    const findProduct = await this.prisma.product.findFirst({
      where: {
        name: createProductDto.name,
        deletedAt: null
      }
    })

    if (findProduct) throw new ConflictException("Product sudah ada")

    const product = await this.prisma.product.create({
      data: createProductDto,
    });
    return {
      message: `Produk ${product.name} berhasil ditambahkan`,
      data: {
        id : product.id
      }
    }
  }
  // ================= FIND ALL ====================
  async findAll(page = 1, limit = 10) {

    const skip = (page - 1) * limit;
    const where = {
      deletedAt: null
    }

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc'
        }
      }),
      this.prisma.product.count({
        where
      })
    ])


    const totalPage = Math.ceil(total / limit);

    return {
      data,
      meta: {
        total,
        totalPage,
        currentPage: page,
        lastPage: totalPage,
        limit
      }
    }
  }

  // ================= FIND ONE BY ID ====================
  async findOneById(id: string) {
    const findProduct = await this.prisma.product.findUnique({
      where: {
        id: id,
        deletedAt: null
      }
    })

    if (!findProduct) throw new NotFoundException("Product tidak ditemukan")

    return findProduct
  }


  // ================== FIND PRODUCT BY IDS ====================
  async findProductByIds(productIds: string[]) {
    return this.prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
        deletedAt: null
      },
    });
  }

  // ====================== UPDATE ===========================
  async update(id: string, updateProductDto: UpdateProductDto) {
    const findProduct = await this.prisma.product.findUnique({
      where: {
        id: id,
        deletedAt: null
      }
    })

    if (!findProduct) throw new NotFoundException("Product tidak ditemukan")

    const updateProduct = await this.prisma.product.update({
      where: {
        id: id,
        deletedAt: null
      },
      data: updateProductDto,
    })

    return {
      message: "Produk ${updateProduct.name} berhasil diupdate",
      data: updateProduct.id
    }
  }
  // ================= DELETE ====================
  async remove(id: string) {
    const findProduct = await this.findOneById(id)

    await this.prisma.product.update({
      where: {
        id: id,
        deletedAt: null
      },
      data: {
        deletedAt: new Date(),
      },
    })

    return {
      message: `Produk ${findProduct.name} berhasil dihapus`,
      data: {
        id : findProduct.id
      }
    }
  }
}
