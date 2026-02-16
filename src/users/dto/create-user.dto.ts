import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsEnum,
} from 'class-validator';

import { Role } from '../../auth/enums/role.enum';

export class CreateUserDto {

  @ApiProperty({ example: 'ramya' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'ramya@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password@123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    enum: Role,
    example: Role.AGENT,
  })
  @IsEnum(Role)
  role: Role;
}
