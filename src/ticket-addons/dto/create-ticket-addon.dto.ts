import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty, Min } from 'class-validator';

export class CreateTicketAddonDto {

  @ApiProperty({ example: 5 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  ticketId: number;

  @ApiProperty({ example: 3 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  priceComponentId: number;
}
