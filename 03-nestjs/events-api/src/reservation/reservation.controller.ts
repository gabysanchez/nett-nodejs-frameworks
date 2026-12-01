import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ReservationService } from './reservation.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';

@Controller('reservation')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @Post()
  create(@Body() body: CreateReservationDto) {
    return this.reservationService.create(body);
  }

  @Get('/:id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.reservationService.findById(id);
  }
}
