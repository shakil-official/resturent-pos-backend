import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiResponse } from '@nestjs/swagger';
import { IsActiveGuard } from 'src/common/guards/active.guard';
import { IsActive } from 'src/common/decorators/isActive.decorator';

@Controller('user')
@UseGuards(IsActiveGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('/')
  @IsActive()
  @ApiResponse({
    status: 200,
    description: 'Users info',
  })
  async getUser(@Req() request: Request): Promise<any> {
    const user = await this.usersService.findOneById(request['sub']);
    return user;
  }
}
