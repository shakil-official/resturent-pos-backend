import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { RefreshToken } from 'src/core/entities/refresh-token.entity';
import { User } from 'src/core/entities/user.entity';
import { RegisterUserDto } from '../auth/dtos/register-user-dto';
import { RegisterUserResponseDto } from '../auth/dtos/register-user-response.dto';
import { UserRepository } from 'src/core/repositories/user.repository';
import { RefreshTokenRepository } from 'src/core/repositories/refresh-token.repository';

@Injectable()
export class UsersService {
  constructor(
    // @InjectRepository(User)
    // private readonly userRepository: Repository<User>,

    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly userRepository: UserRepository,
  ) {}

  public async findOneByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneByWhere({ email });
  }

  public async createUser(
    createUserDto: RegisterUserDto,
  ): Promise<RegisterUserResponseDto> {
    const hashPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.userRepository.create({
      ...createUserDto,
      password_hash: hashPassword,
    });
    const { ...userWithoutPassword } = user;
    return userWithoutPassword as RegisterUserResponseDto;
  }

  public async findOneById(id: string): Promise<Partial<User> | null> {
    return this.userRepository.findOneUserById(id);
  }

  public async saveRefreshToken(
    refreshToken: string,
    userId: string,
    ipAddress: string,
  ): Promise<boolean> {
    try {
      const refreshTokenEntity = await this.refreshTokenRepository.create({
        token: refreshToken,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        user_id: userId,
        ip_address: ipAddress,
      });
      console.log(refreshTokenEntity);
      return true;
    } catch (e) {
      console.log(e);
      return false;
    }
  }
}
