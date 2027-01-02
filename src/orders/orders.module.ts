import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { OrdersController } from './orders.controller.js';
import { ProductsModule } from '../products/products.module.js';
import { OrderItemsModule } from '../order-items/order-items.module.js';
import { UsersModule } from '../users/users.module.js';
import { DailySlotsModule } from '../daily-slots/daily-slots.module.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
  imports : [ProductsModule, OrderItemsModule, UsersModule, DailySlotsModule]
})
export class OrdersModule {}
