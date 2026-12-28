import { ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ConnectableObservable, NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {

  constructor(private readonly prisma: PrismaService) {}


  // ================= CREATE ====================
  async create(createUserDto: CreateUserDto) {
    const existing = await this.prisma.user.findFirst({
      where: {
        email: createUserDto.email,
        deletedAt : null
      }
    })
    if(existing){
      throw new ConflictException("Dah Ada Kink !")
    }


    await this.prisma.user.create({
      data: createUserDto,
      select: {
        id : true
      }
    })

    return {
      message: "User berhasil di buat"
    }
  }

  // ================== READ ===================
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit
    const where = {deletedAt : null}

    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take : limit,
        orderBy: {
          createdAt: 'desc'
        }
      }),
      this.prisma.user.count({where})
    ])

    const totalPage = Math.ceil(total/limit)

    return {
      data,
      meta: {
        total,
        totalPage,
        currentPage : page,
        lastPage : totalPage,
        limit
      }
    }
  }

  // ================= FIND ONE BY ID ====================
  async findOneById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
        deletedAt : null
      },
      select : {
        id : true,
        email : true
      }
    })

    if(!user){
      throw new NotFoundException(`User tidak di temukan`)
    }

    return user
  }


  // ================= UPDATE ====================
  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOneById(id)
    if(!user){
      throw new NotFoundException(`User tidak di temukan`)
    }
    await this.prisma.user.update({
      where: {id},
      data: updateUserDto
    })

    return {
      message: "User berhasil di update"
    }
  }

  // ================= REMOVE ====================
  async remove(id: string) {
    const user = await this.findOneById(id)
    if(!user){
      throw new NotFoundException(`User tidak di temukan`)
    }

    await this.prisma.user.update({
      where : {id},
      data: {
        deletedAt: new Date()
      }
    })

    return {
      message: "User berhasil di hapus"
    }
  }
}
