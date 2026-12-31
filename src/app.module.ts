import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { ProductsModule } from './products/products.module.js';
import { DailySlotsModule } from './daily-slots/daily-slots.module.js';


@Module({
  imports: [PrismaModule, UsersModule, ProductsModule, DailySlotsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
