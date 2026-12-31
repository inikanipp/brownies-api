import { PartialType } from '@nestjs/mapped-types';
import { CreateDailySlotDto } from './create-daily-slot.dto.js';

export class UpdateDailySlotDto extends PartialType(CreateDailySlotDto) {}
