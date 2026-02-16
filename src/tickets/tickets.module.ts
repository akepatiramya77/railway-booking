import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';

import { TicketEntity } from './ticket.entity';
import { PassengerEntity } from '../passengers/passenger.entity';
import { SeatAllocationEntity } from '../seat-allocation/seat-allocation.entity';
import { TrainEntity } from '../trains/train.entity';
import { TicketAddonEntity } from '../ticket-addons/ticket-addon.entity';
import { PriceComponentEntity } from '../price-components/price-component.entity';

import { PriceComponentsModule } from '../price-components/price-components.module';
import { TicketAddonsModule } from '../ticket-addons/ticket-addons.module';
import { PaymentsModule } from '../payments/payments.module';
import { InvoicesModule } from '../invoices/invoices.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TicketEntity,
      PassengerEntity,
      SeatAllocationEntity,
      TrainEntity,
      TicketAddonEntity,
      PriceComponentEntity,
    ]),
    PriceComponentsModule,
    TicketAddonsModule,
    PaymentsModule,
    InvoicesModule,
  ],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [TicketsService],
})
export class TicketsModule {}
