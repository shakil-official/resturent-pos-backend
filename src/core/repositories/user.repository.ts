import { InjectRepository } from '@nestjs/typeorm';

import { FindOptionsWhere, Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { BaseRepository } from './base/base.repository';

export class UserRepository extends BaseRepository<User> {
  // implements UserRepositoryInterface
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {
    super(userRepository);
  }

  private sanitizeUser(user: User): Partial<User> {
    const { password_hash, created_at, updated_at, ...rest } = user;
    return rest;
  }

  // public findOneByIdCustom(id: string): Promise<User | null> {
  //   return this.userRepository.findOne({
  //     where: { id },
  //   });
  // }
  public async findOneUserById(id: string): Promise<Partial<User> | null> {
    const user = await this.userRepository.findOne({
      where: { id },
    });
    return user ? this.sanitizeUser(user) : null;
  }
}
