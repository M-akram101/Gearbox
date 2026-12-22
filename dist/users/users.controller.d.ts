import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): CreateUserDto;
    findAll(): string;
    findOne(id: number): string;
    update(id: string, updateUserDto: UpdateUserDto): string;
    remove(id: string): string;
}
