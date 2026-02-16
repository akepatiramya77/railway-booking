import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PackageEntity } from '../packages/package.entity';

export enum ComponentType {
  BASE = 'BASE',
  ADDON = 'ADDON',
}

export enum ChargeType {
  PER_TICKET = 'PER_TICKET',
  PER_PERSON = 'PER_PERSON',
}

@Entity('price_component_master')
export class PriceComponentEntity {

  @PrimaryGeneratedColumn({ name: 'price_component_id' })
  priceComponentId: number;

  @ManyToOne(() => PackageEntity)
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @Column({ name: 'component_code', length: 30 })
  componentCode: string;

  @Column({ name: 'component_name', length: 100 })
  componentName: string;

  @Column({ type: 'enum', enum: ComponentType })
  componentType: ComponentType;

  @Column({ name: 'class_applicable', length: 20 })
  classApplicable: string;

  @Column({ type: 'enum', enum: ChargeType })
  chargeType: ChargeType;

  @Column({ name: 'price_amount', type: 'decimal', precision: 10, scale: 2 })
  priceAmount: number;

  @Column({ default: 'ACTIVE' })
  status: string;
}
