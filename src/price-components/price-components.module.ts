import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PriceComponentEntity } from './price-component.entity';
import { PriceComponentsService } from './price-components.service';
import { PriceComponentsController } from './price-components.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PriceComponentEntity])],
  providers: [PriceComponentsService],
  controllers: [PriceComponentsController],
  exports: [PriceComponentsService],
})
export class PriceComponentsModule {}
