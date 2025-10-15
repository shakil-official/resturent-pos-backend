import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

import * as bcrypt from 'bcryptjs';
import { RegisterUserDto } from './dtos/register-user-dto';
import { RegisterUserResponseDto } from './dtos/register-user-response.dto';
import { LoginResponseDto } from './dtos/login-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  public async register(
    registerUserDto: RegisterUserDto,
  ): Promise<RegisterUserResponseDto> {
    const existingUser = await this.usersService.findOneByEmail(
      registerUserDto.email,
    );
    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    const user = await this.usersService.createUser(registerUserDto);
    return user;
  }

  async signIn(
    email: string,
    pass: string,
    ipAddress: string,
  ): Promise<LoginResponseDto> {
    const user = await this.usersService.findOneByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!(await bcrypt.compare(pass, user?.password_hash))) {
      throw new UnauthorizedException();
    }

    console.log(user);
    const payload = {
      sub: user.id,
      email: user.email,
      userId: user.id,
      role: user.role,
      is_active: user.is_active,
    };
    const refreshToken = await this.generateRefreshToken(user.id, ipAddress);
    return {
      access_token: await this.jwtService.signAsync(payload),
      refresh_token: refreshToken,
    };
  }

  private async generateRefreshToken(
    userId: string,
    ipAddress: string,
  ): Promise<string> {
    const refreshTokenPayload = { userId: userId };
    const refreshToken = await this.jwtService.signAsync(refreshTokenPayload, {
      expiresIn: '7d', // Refresh token expiry
    });

    await this.usersService.saveRefreshToken(refreshToken, userId, ipAddress);

    return refreshToken;
  }
}
