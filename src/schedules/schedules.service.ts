import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ScheduleEntity } from './schedule.entity';
import { ScheduleStopEntity } from './schedule-stop.entity';
import { PackageEntity } from '../packages/package.entity';
import { RouteEntity } from '../routes/route.entity';
import { StationEntity } from '../stations/stations.entity';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { CreateScheduleStopDto } from './dto/create-schedule-stop.dto';

@Injectable()
export class SchedulesService {

  constructor(
    @InjectRepository(ScheduleEntity)
    private readonly scheduleRepo: Repository<ScheduleEntity>,

    @InjectRepository(ScheduleStopEntity)
    private readonly stopRepo: Repository<ScheduleStopEntity>,

    @InjectRepository(PackageEntity)
    private readonly packageRepo: Repository<PackageEntity>,

    @InjectRepository(RouteEntity)
    private readonly routeRepo: Repository<RouteEntity>,

    @InjectRepository(StationEntity)
    private readonly stationRepo: Repository<StationEntity>,
  ) {}

  async createSchedule(dto: CreateScheduleDto) {

    const pkg = await this.packageRepo.findOne({
      where: { packageId: dto.packageId },
    });

    if (!pkg) throw new NotFoundException('Package not found');

    const route = await this.routeRepo.findOne({
      where: { routeId: dto.routeId },
    });

    if (!route) throw new NotFoundException('Route not found');

    const schedule = this.scheduleRepo.create({
      package: pkg,
      route,
      runDay: dto.runDay,
      status: 'ACTIVE',
    });

    return this.scheduleRepo.save(schedule);
  }

  async createScheduleStop(dto: CreateScheduleStopDto) {

    const schedule = await this.scheduleRepo.findOne({
      where: { scheduleId: dto.scheduleId },
    });

    if (!schedule) throw new NotFoundException('Schedule not found');

    const station = await this.stationRepo.findOne({
      where: { stationId: dto.stationId },
    });

    if (!station) throw new NotFoundException('Station not found');

    const stop = this.stopRepo.create({
      schedule,
      station,
      arrivalTime: dto.arrivalTime,
      departureTime: dto.departureTime,
      dayNo: dto.dayNo,
      sequenceNo: dto.sequenceNo,
    });

    return this.stopRepo.save(stop);
  }

  async getSchedule(scheduleId: number) {
    return this.scheduleRepo.findOne({
      where: { scheduleId },
      relations: ['route', 'package', 'stops'],
    });
  }
}
