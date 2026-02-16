import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  DeleteDateColumn,
  CreateDateColumn,
} from 'typeorm';

import { TrainEntity } from '../trains/train.entity';
import { PassengerEntity } from '../passengers/passenger.entity';
import { SeatAllocationEntity } from '../seat-allocation/seat-allocation.entity';
import { SeatEntity } from '../seats/seat.entity';
import { TicketAddonEntity } from '../ticket-addons/ticket-addon.entity';
import { PaymentEntity } from '../payments/payment.entity';
import { InvoiceEntity } from '../invoices/invoice.entity';

export enum TicketStatus {
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
}

@Entity('ticket')
export class TicketEntity {
  @PrimaryGeneratedColumn({ name: 'ticket_id' })
  ticketId: number;

  @Column({ unique: true })
  pnr: string;

  @Column({ name: 'travel_date', type: 'date' })
  travelDate: Date;

  @ManyToOne(() => TrainEntity)
  @JoinColumn({ name: 'train_id' })
  train: TrainEntity;

  @ManyToOne(() => PassengerEntity)
  @JoinColumn({ name: 'passenger_id' })
  passenger: PassengerEntity;

  @ManyToOne(() => SeatEntity)
  @JoinColumn({ name: 'seat_id' })
  seat: SeatEntity;

  @ManyToOne(() => SeatAllocationEntity)
  @JoinColumn({ name: 'seat_allocation_id' })
  seatAllocation: SeatAllocationEntity;

  @OneToMany(() => TicketAddonEntity, addon => addon.ticket, { cascade: true })
  addons: TicketAddonEntity[];

  @OneToMany(() => PaymentEntity, payment => payment.ticket)
  payments: PaymentEntity[];

  @OneToMany(() => InvoiceEntity, invoice => invoice.ticket)
  invoices: InvoiceEntity[];

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  baseFare: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  addonFare: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalFare: number;

  @Column({ type: 'enum', enum: TicketStatus })
  status: TicketStatus;

  @CreateDateColumn()
  createdAt: Date;

  @DeleteDateColumn()
  deletedAt?: Date;
}
