import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UserEntity } from '../users/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { Role } from './enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

 
  async register(dto: RegisterDto) {
    const existing = await this.userRepo.findOne({
      where: [
        { username: dto.username },
        { email: dto.email },
      ],
    });

    if (existing) {
      throw new ConflictException('User already exists');
    }

    if (!dto.password || dto.password.length < 6) {
      throw new BadRequestException(
        'Password must be at least 6 characters',
      );
    }

    const role = dto.role && Object.values(Role).includes(dto.role)
      ? dto.role
      : Role.USER;

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = this.userRepo.create({
      username: dto.username,
      email: dto.email,
      passwordHash,
      role,
      isActive: true,
    });

    const savedUser = await this.userRepo.save(user);

    const payload = {
      userId: savedUser.userId,
      username: savedUser.username,
      role: savedUser.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: payload,
    };
  }

  
  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({
      where: { username: dto.username },
      select: [
        'userId',
        'username',
        'passwordHash',
        'role',
        'isActive',
      ],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException(
        'User account is inactive',
      );
    }

    const isMatch = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      userId: user.userId,
      username: user.username,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: payload,
    };
  }
}
