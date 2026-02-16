import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import { PackageEntity } from '../packages/package.entity';
import { RouteEntity } from '../routes/route.entity';
import { ScheduleStopEntity } from './schedule-stop.entity';

@Entity({ name: 'schedule_master' })
export class ScheduleEntity {

  @PrimaryGeneratedColumn({ name: 'schedule_id' })
  scheduleId: number;

  @ManyToOne(() => PackageEntity)
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @ManyToOne(() => RouteEntity)
  @JoinColumn({ name: 'route_id' })
  route: RouteEntity;

  @Column({ name: 'run_day', length: 10 })
  runDay: string;

  @Column({ default: 'ACTIVE' })
  status: string;

  @OneToMany(() => ScheduleStopEntity, stop => stop.schedule)
  stops: ScheduleStopEntity[];
}
