import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { InvoicesService } from './invoices.service';

@ApiTags('Invoices')
@ApiBearerAuth('access-token')
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly service: InvoicesService) {}

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'Get invoices by ticket ID' })
  findByTicket(@Param('ticketId') ticketId: number) {
    return this.service.findByTicket(Number(ticketId));
  }
}
