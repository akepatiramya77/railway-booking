import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TicketEntity, TicketStatus } from '../tickets/ticket.entity';
import { PaymentStatus } from '../payments/payment.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(TicketEntity)
    private readonly ticketRepo: Repository<TicketEntity>,
  ) {}

  async getRevenueByTrain(trainId: number) {
    const tickets = await this.ticketRepo.find({
      where: {
        train: { trainId },
        status: TicketStatus.CONFIRMED,
      },
      relations: ['payments', 'train'],
    });

    // Only count tickets with SUCCESS payment
    const successfulTickets = tickets.filter(ticket =>
      ticket.payments?.some(p => p.status === PaymentStatus.SUCCESS),
    );

    const totalTickets = successfulTickets.length;

    const totalRevenue = successfulTickets.reduce(
      (sum, ticket) => sum + Number(ticket.totalFare),
      0,
    );

    return {
      trainId,
      totalTickets,
      totalRevenue,
    };
  }
}
