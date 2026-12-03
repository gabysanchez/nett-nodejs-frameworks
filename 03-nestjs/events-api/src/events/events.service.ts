import { Injectable, NotFoundException } from '@nestjs/common';
import { createInitialEvents } from './data/events.data.js';
import { Event } from './interfaces/events.interface.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';

@Injectable()
export class EventsService {
  private readonly events = createInitialEvents();

  findAll(): Event[] {
    return this.events;
  }

  findById(id: number): Event {
    const event = this.events.find((event) => event.id === id);

    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }

    return event;
  }

  create({ title, date, capacity }: CreateEventDto): Event {
    const event: Event = {
      id: this.events.length + 1,
      title,
      date,
      capacity,
      availableSeats: capacity,
    };
    this.events.push(event);
    return event;
  }

  update(
    id: number,
    { title, date, capacity }: UpdateEventDto,
  ): Event | undefined {
    const event = this.findById(id);

    if (!event) return undefined;

    event.title = title ?? event.title;
    event.date = date ?? event.date;
    event.capacity = capacity ?? event.capacity;
    event.availableSeats = capacity ?? event.availableSeats;

    return event;
  }

  remove(id: number): void {
    const event = this.findById(id);
    this.events.splice(this.events.indexOf(event), 1);
  }
}
