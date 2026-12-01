import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { ReservationModule } from './reservation/reservation.module.js';

@Module({
  imports: [EventsModule, ReservationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
