import { Injectable } from '@nestjs/common';
import { LoggerService } from './user.logger.js';

import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly logger: LoggerService) {}
  create(createUserDto: CreateUserDto) {
    return createUserDto;
  }

  findAll() {
    this.logger.log('Finding all users');
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
