import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TicketAddonEntity } from './ticket-addon.entity';
import { TicketAddonsService } from './ticket-addons.service';
import { TicketAddonsController } from './ticket-addons.controller';

import { TicketEntity } from '../tickets/ticket.entity';
import { PriceComponentEntity } from '../price-components/price-component.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TicketAddonEntity,
      TicketEntity,
      PriceComponentEntity,
    ]),
  ],
  providers: [TicketAddonsService],
  controllers: [TicketAddonsController],
  exports: [TicketAddonsService],
})
export class TicketAddonsModule {}
