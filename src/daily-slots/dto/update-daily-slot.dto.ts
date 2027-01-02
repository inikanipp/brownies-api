import { PartialType } from '@nestjs/swagger';
import { CreateDailySlotDto } from './create-daily-slot.dto.js';

export class UpdateDailySlotDto extends PartialType(CreateDailySlotDto) {}
