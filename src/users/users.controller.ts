import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  Headers,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  private users = [
    {
      id: 1,
      username: 'Mohamed',
      email: 'mohamed@esprit.tn',
      status: 'active',
    },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  @Get()
  tous(@Query('status') status?: string) {
    if (status) {
      return this.users.filter((user) => user.status === status);
    }
    return this.users;
  }

  @Get('active/:status')
  findActiveByStatus(@Param('status') status: string) {
    return this.users.filter(
      (user) =>
        user.status === status &&
        (user.status === 'active' || user.status === 'inactive'),
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.users.find((user) => user.id === +id);
  }

  @Post()
  create(
    @Body() createUserDto: CreateUserDto,
    @Headers('authorization') auth: string,
  ) {
    const newUser = {
      id:
        this.users.length > 0
          ? Math.max(...this.users.map((u) => u.id)) + 1
          : 1,
      ...createUserDto,
      status: createUserDto.status || 'active',
      authInfo: auth,
    };
    this.users.push(newUser);
    return newUser;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() createUserDto: CreateUserDto) {
    const index = this.users.findIndex((user) => user.id === +id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...createUserDto };
      return this.users[index];
    }
    return { message: 'Utilisateur introuvable' };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const index = this.users.findIndex((user) => user.id === +id);
    if (index !== -1) {
      const deletedUser = this.users.splice(index, 1);
      return deletedUser[0];
    }
    return { message: 'Utilisateur introuvable' };
  }
}
