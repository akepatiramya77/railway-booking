import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';

import { PaymentEntity, PaymentStatus } from './payment.entity';
import { TicketEntity } from '../tickets/ticket.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(PaymentEntity)
    private paymentRepo: Repository<PaymentEntity>,
  ) {}

  async createPayment(ticket: TicketEntity) {
    return this.paymentRepo.save(
      this.paymentRepo.create({
        ticket,
        transactionId: randomUUID(),
        amount: ticket.totalFare,
        status: PaymentStatus.SUCCESS,
      }),
    );
  }

  async findByTicket(ticketId: number) {
    return this.paymentRepo.find({
      where: {
        ticket: { ticketId },
      },
      relations: ['ticket'],
    });
  }
}
