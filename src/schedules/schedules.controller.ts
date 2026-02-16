import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { CreateScheduleStopDto } from './dto/create-schedule-stop.dto';

@Controller('schedules')
export class SchedulesController {

  constructor(private readonly service: SchedulesService) {}

  @Post()
  create(@Body() dto: CreateScheduleDto) {
    return this.service.createSchedule(dto);
  }

  @Post('stop')
  createStop(@Body() dto: CreateScheduleStopDto) {
    return this.service.createScheduleStop(dto);
  }

  @Get(':id')
  get(@Param('id') id: number) {
    return this.service.getSchedule(Number(id));
  }
}
