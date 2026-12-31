import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DailySlotsService } from './daily-slots.service.js';
import { CreateDailySlotDto } from './dto/create-daily-slot.dto.js';
import { UpdateDailySlotDto } from './dto/update-daily-slot.dto.js';

@Controller('daily-slots')
export class DailySlotsController {
  constructor(private readonly dailySlotsService: DailySlotsService) {}

  @Post()
  create(@Body() createDailySlotDto: CreateDailySlotDto) {
    return this.dailySlotsService.create(createDailySlotDto);
  }

  @Get()
  findAll() {
    return this.dailySlotsService.findAll();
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
