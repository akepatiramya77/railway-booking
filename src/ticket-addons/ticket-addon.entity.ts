import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from 'typeorm';
import { TicketEntity } from '../tickets/ticket.entity';
import { PriceComponentEntity } from '../price-components/price-component.entity';

@Entity('ticket_addon')
export class TicketAddonEntity {

  @PrimaryGeneratedColumn({ name: 'ticket_addon_id' })
  ticketAddonId: number;

  @ManyToOne(() => TicketEntity)
  @JoinColumn({ name: 'ticket_id' })
  ticket: TicketEntity;

  @ManyToOne(() => PriceComponentEntity)
  @JoinColumn({ name: 'price_component_id' })
  priceComponent: PriceComponentEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;
}
