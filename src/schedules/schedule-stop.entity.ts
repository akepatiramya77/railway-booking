import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { ScheduleEntity } from './schedule.entity';
import { StationEntity } from '../stations/stations.entity';

@Entity({ name: 'schedule_stop' })
export class ScheduleStopEntity {

  @PrimaryGeneratedColumn({ name: 'schedule_stop_id' })
  scheduleStopId: number;

  @ManyToOne(() => ScheduleEntity)
  @JoinColumn({ name: 'schedule_id' })
  schedule: ScheduleEntity;

  @ManyToOne(() => StationEntity)
  @JoinColumn({ name: 'station_id' })
  station: StationEntity;

  @Column({ type: 'time', nullable: true })
  arrivalTime: string;

  @Column({ type: 'time', nullable: true })
  departureTime: string;

  @Column({ name: 'day_no' })
  dayNo: number;

  @Column({ name: 'sequence_no' })
  sequenceNo: number;
}
