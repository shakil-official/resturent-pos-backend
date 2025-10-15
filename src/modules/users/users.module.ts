import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/core/entities/user.entity';
import { UsersController } from './users.controller';
import { RefreshToken } from 'src/core/entities/refresh-token.entity';
import { UserRepository } from 'src/core/repositories/user.repository';
import { RefreshTokenRepository } from 'src/core/repositories/refresh-token.repository';

@Module({
  imports: [TypeOrmModule.forFeature([User, RefreshToken])],
  providers: [UsersService, UserRepository, RefreshTokenRepository],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
