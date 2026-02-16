import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { TicketEntity } from '../tickets/ticket.entity';

export enum PaymentStatus {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

@Entity('payment')
export class PaymentEntity {
  @PrimaryGeneratedColumn()
  paymentId: number;

  @ManyToOne(() => TicketEntity, ticket => ticket.payments)
  @JoinColumn({ name: 'ticket_id' })
  ticket: TicketEntity;

  @Column()
  transactionId: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
  })
  status: PaymentStatus;

  @CreateDateColumn()
  createdAt: Date;
}
