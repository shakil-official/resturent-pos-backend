import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { IsActiveGuard } from '../../common/guards/active.guard';

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: 'secret',
      signOptions: { expiresIn: '10m' },
    }),
  ],
  providers: [AuthService, IsActiveGuard],
  controllers: [AuthController],
  exports: [AuthService, IsActiveGuard],
})
export class AuthModule {}
