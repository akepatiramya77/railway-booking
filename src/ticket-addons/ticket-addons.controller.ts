import {
  Controller,
  Post,
  Body,
  Get,
  Param,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

import { TicketAddonsService } from './ticket-addons.service';
import { CreateTicketAddonDto } from './dto/create-ticket-addon.dto';

@ApiTags('Ticket Add-ons')
@ApiBearerAuth('access-token')
@Controller('ticket-addons')
export class TicketAddonsController {

  constructor(private readonly service: TicketAddonsService) {}

  @Post()
  @ApiOperation({ summary: 'Attach add-on to ticket' })
  create(@Body() dto: CreateTicketAddonDto) {
    return this.service.create(dto);
  }

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'Get add-ons by ticket' })
  @ApiParam({ name: 'ticketId', example: 5 })
  findByTicket(@Param('ticketId') ticketId: string) {
    return this.service.findByTicket(Number(ticketId));
  }
}
