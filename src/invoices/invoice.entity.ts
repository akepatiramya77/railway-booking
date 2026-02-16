import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { TicketEntity } from '../tickets/ticket.entity';

@Entity('invoice')
export class InvoiceEntity {
  @PrimaryGeneratedColumn()
  invoiceId: number;

  @ManyToOne(() => TicketEntity, ticket => ticket.invoices)
  @JoinColumn({ name: 'ticket_id' })
  ticket: TicketEntity;

  @Column()
  invoiceNumber: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @CreateDateColumn()
  issuedAt: Date;
}
