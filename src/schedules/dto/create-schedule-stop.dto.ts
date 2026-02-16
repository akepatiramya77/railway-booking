import {
  IsInt,
  IsOptional,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateScheduleStopDto {

  @ApiProperty({ example: 1 })
  @IsInt()
  scheduleId: number;

  @ApiProperty({ example: 3 })
  @IsInt()
  stationId: number;

  @ApiProperty({ example: '08:30:00', required: false })
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
  arrivalTime?: string;

  @ApiProperty({ example: '08:40:00', required: false })
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
  departureTime?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  dayNo: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  sequenceNo: number;
}
