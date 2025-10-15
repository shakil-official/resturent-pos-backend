// roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
export const IsActive = () => SetMetadata('is_active', true);
