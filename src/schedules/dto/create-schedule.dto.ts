import { IsInt, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateScheduleDto {

  @ApiProperty({ example: 1 })
  @IsInt()
  packageId: number;

  @ApiProperty({ example: 2 })
  @IsInt()
  routeId: number;

  @ApiProperty({ example: 'MONDAY' })
  @IsString()
  @IsNotEmpty()
  runDay: string;
}
