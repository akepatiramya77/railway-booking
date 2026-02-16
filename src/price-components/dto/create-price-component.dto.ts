import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString, IsNotEmpty } from 'class-validator';
import { ComponentType, ChargeType } from '../price-component.entity';

export class CreatePriceComponentDto {

  @ApiProperty({ example: 1 })
  @IsNumber()
  packageId: number;

  @ApiProperty({ example: 'BASE_AC' })
  @IsString()
  @IsNotEmpty()
  componentCode: string;

  @ApiProperty({ example: 'AC Base Fare' })
  @IsString()
  @IsNotEmpty()
  componentName: string;

  @ApiProperty({ enum: ComponentType })
  @IsEnum(ComponentType)
  componentType: ComponentType;

  @ApiProperty({ example: 'AC' })
  @IsString()
  classApplicable: string;

  @ApiProperty({ enum: ChargeType })
  @IsEnum(ChargeType)
  chargeType: ChargeType;

  @ApiProperty({ example: 2500 })
  @IsNumber()
  priceAmount: number;
}
