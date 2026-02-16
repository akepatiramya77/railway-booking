import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PriceComponentEntity } from './price-component.entity';

@Injectable()
export class PriceComponentsService {

  constructor(
    @InjectRepository(PriceComponentEntity)
    private readonly repo: Repository<PriceComponentEntity>,
  ) {}

  async create(data: Partial<PriceComponentEntity>) {
    return this.repo.save(this.repo.create(data));
  }

  async findAll() {
    return this.repo.find({ relations: ['package'] });
  }

  async findActiveAddOnByCode(code: string) {
    const component = await this.repo.findOne({
      where: {
        componentCode: code,
        status: 'ACTIVE',
      },
    });

    if (!component) {
      throw new NotFoundException('Add-on not found');
    }

    return component;
  }
}
