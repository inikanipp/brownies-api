import { Module } from '@nestjs/common';
import { DailySlotsService } from './daily-slots.service.js';
import { DailySlotsController } from './daily-slots.controller.js';
import { ProductsModule } from '../products/products.module.js';

@Module({
  imports : [ProductsModule],
  controllers: [DailySlotsController],
  providers: [DailySlotsService],
  exports : [DailySlotsService]
})
export class DailySlotsModule {}
