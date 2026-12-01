import { Injectable, NotFoundException } from '@nestjs/common';
import { Reservation } from './interfaces/reservation.interfaces.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';

@Injectable()
export class ReservationService {
  private readonly reservations: Reservation[] = [];
  private nextId = 1;

  constructor() {}

  create({ eventId, quantity }: CreateReservationDto): Reservation {
    const reservation: Reservation = {
      id: this.nextId++,
      eventId,
      quantity,
    };
    this.reservations.push(reservation);

    return reservation;
  }

  findById(id: number): Reservation {
    const reservation = this.reservations.find((item) => item.id === id);
    if (!reservation) {
      throw new NotFoundException(`Reservation with ID ${id} no found`);
    }

    return reservation;
  }
}
