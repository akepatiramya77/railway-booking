import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';

import { TicketEntity, TicketStatus } from './ticket.entity';
import { PassengerEntity } from '../passengers/passenger.entity';
import { SeatAllocationEntity } from '../seat-allocation/seat-allocation.entity';
import { BookTicketDto } from './dto/book-ticket.dto';

import { PaymentsService } from '../payments/payments.service';
import { InvoicesService } from '../invoices/invoices.service';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(TicketEntity)
    private readonly ticketRepo: Repository<TicketEntity>,

    @InjectRepository(PassengerEntity)
    private readonly passengerRepo: Repository<PassengerEntity>,

    @InjectRepository(SeatAllocationEntity)
    private readonly allocationRepo: Repository<SeatAllocationEntity>,

    private readonly paymentsService: PaymentsService,
    private readonly invoicesService: InvoicesService,
  ) {}

  
  async bookTicket(dto: BookTicketDto) {
    const allocation = await this.allocationRepo.findOne({
      where: { allocationId: dto.seatAllocationId },
      relations: ['seat', 'train'],
    });

    if (!allocation || allocation.status !== 'AVAILABLE') {
      throw new BadRequestException('Seat not available');
    }

    const passenger = await this.passengerRepo.save(
      this.passengerRepo.create(dto.passenger),
    );

    const baseFare = 1000;
    const addonFare = 0;

    const ticket = this.ticketRepo.create({
      pnr: randomUUID().slice(0, 8).toUpperCase(),
      travelDate: allocation.travelDate,
      train: allocation.train,
      seat: allocation.seat,
      seatAllocation: allocation,
      passenger,
      baseFare,
      addonFare,
      totalFare: baseFare + addonFare,
      status: TicketStatus.CONFIRMED,
    });

    const savedTicket = await this.ticketRepo.save(ticket);

    allocation.status = 'BOOKED';
    await this.allocationRepo.save(allocation);

    await this.paymentsService.createPayment(savedTicket);

    await this.invoicesService.generateInvoice(savedTicket);

    return savedTicket;
  }

  async getTicketByPnr(pnr: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { pnr },
      relations: ['train', 'passenger', 'seat', 'seatAllocation'],
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    return ticket;
  }

  async cancelTicket(pnr: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { pnr },
      relations: ['seatAllocation'],
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    if (ticket.status === TicketStatus.CANCELLED) {
      throw new BadRequestException('Ticket already cancelled');
    }

    ticket.status = TicketStatus.CANCELLED;

    ticket.seatAllocation.status = 'AVAILABLE';

    await this.allocationRepo.save(ticket.seatAllocation);
    await this.ticketRepo.save(ticket);

    return {
      message: 'Ticket cancelled successfully',
      pnr: ticket.pnr,
    };
  }

  async getMyBookings(page = 1, limit = 10) {
    const [data, total] = await this.ticketRepo.findAndCount({
      relations: ['train', 'seat', 'seatAllocation', 'passenger', 'payments'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      total,
      page,
      limit,
      data,
    };
  }

}
