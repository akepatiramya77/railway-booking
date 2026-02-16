import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';

import { InvoiceEntity } from './invoice.entity';
import { TicketEntity } from '../tickets/ticket.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(InvoiceEntity)
    private invoiceRepo: Repository<InvoiceEntity>,
  ) {}

  async generateInvoice(ticket: TicketEntity) {
    return this.invoiceRepo.save(
      this.invoiceRepo.create({
        ticket,
        invoiceNumber: randomUUID().slice(0, 10).toUpperCase(),
        amount: ticket.totalFare,
      }),
    );
  }

  async findByTicket(ticketId: number) {
    return this.invoiceRepo.find({
      where: {
        ticket: { ticketId },
      },
      relations: ['ticket'],
    });
  }
}
