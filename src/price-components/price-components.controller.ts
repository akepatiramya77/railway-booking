import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PriceComponentsService } from './price-components.service';

@ApiTags('Price Components')
@Controller('price-components')
export class PriceComponentsController {

  constructor(private readonly service: PriceComponentsService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
