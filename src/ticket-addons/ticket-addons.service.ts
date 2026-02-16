import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TicketAddonEntity } from './ticket-addon.entity';
import { TicketEntity } from '../tickets/ticket.entity';
import { PriceComponentEntity, ComponentType } from '../price-components/price-component.entity';

@Injectable()
export class TicketAddonsService {

  constructor(
    @InjectRepository(TicketAddonEntity)
    private readonly ticketAddonRepo: Repository<TicketAddonEntity>,

    @InjectRepository(TicketEntity)
    private readonly ticketRepo: Repository<TicketEntity>,

    @InjectRepository(PriceComponentEntity)
    private readonly priceRepo: Repository<PriceComponentEntity>,
  ) {}

  async create(dto: {
    ticketId: number;
    priceComponentId: number;
  }) {

    const ticket = await this.ticketRepo.findOne({
      where: { ticketId: dto.ticketId },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    const component = await this.priceRepo.findOne({
      where: {
        priceComponentId: dto.priceComponentId,
        componentType: ComponentType.ADDON,
        status: 'ACTIVE',
      },
    });

    if (!component) {
      throw new BadRequestException('Invalid add-on component');
    }

    return this.ticketAddonRepo.save(
      this.ticketAddonRepo.create({
        ticket,
        priceComponent: component,
        amount: component.priceAmount,
      }),
    );
  }

  async findByTicket(ticketId: number) {
    return this.ticketAddonRepo.find({
      where: { ticket: { ticketId } },
      relations: ['priceComponent'],
    });
  }
}
