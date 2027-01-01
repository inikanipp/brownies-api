import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { DailySlotsService } from './daily-slots.service.js';
import { CreateDailySlotDto } from './dto/create-daily-slot.dto.js';
import { UpdateDailySlotDto } from './dto/update-daily-slot.dto.js';
import { ApiQuery } from '@nestjs/swagger';

@Controller('daily-slots')
export class DailySlotsController {
  constructor(private readonly dailySlotsService: DailySlotsService) {}
  
  @Post()
  create(@Body() createDailySlotDto: CreateDailySlotDto) {
    return this.dailySlotsService.create(createDailySlotDto);
  }

  @Get()
  @ApiQuery({
    name : 'page',
    type : Number,
    required : false,
  })
  @ApiQuery({
    name : 'limit',
    type : Number,
    required : false,
  })
  @ApiQuery({
    name : 'search',
    type : String,
    required : false,
  })
  @ApiQuery({
    name : 'date',
    type : String,
    required : false,
  })
  findAll(
    @Query('page') page : number = 1,
    @Query('limit') limit : number = 10,
    @Query('search') search? : string,
    @Query('date') date?: string
  ) {
    return this.dailySlotsService.findAll(page, limit, search, date);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dailySlotsService.findOneById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDailySlotDto: UpdateDailySlotDto) {
    return this.dailySlotsService.update(id, updateDailySlotDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dailySlotsService.remove(id);
  }
}
