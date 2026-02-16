import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ScheduleEntity } from './schedule.entity';
import { ScheduleStopEntity } from './schedule-stop.entity';
import { SchedulesService } from './schedules.service';
import { SchedulesController } from './schedules.controller';

import { PackageEntity } from '../packages/package.entity';
import { RouteEntity } from '../routes/route.entity';
import { StationEntity } from '../stations/stations.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ScheduleEntity,
      ScheduleStopEntity,
      PackageEntity,
      RouteEntity,
      StationEntity,
    ]),
  ],
  providers: [SchedulesService],
  controllers: [SchedulesController],
})
export class SchedulesModule {}
