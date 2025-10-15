import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class IsActiveGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const active = this.reflector.get<string[]>(
      'is_active',
      context.getHandler(),
    );
    if (!active) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user?.is_active) {
      throw new ForbiddenException('Not a active user');
    }

    const isActive = active == user?.is_active;
    if (!isActive) {
      throw new ForbiddenException('Not a active user');
    }

    return true;
  }
}
