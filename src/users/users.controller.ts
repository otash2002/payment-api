import { Controller, Get, Post, Put, Delete, Body, Param ,UseGuards, Request} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {

  constructor(private userService: UsersService) {}

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get('active')
  findActive() {
    return this.userService.findActive();
  }

    @UseGuards(AuthGuard)
@Get('balance')
getBalance(@Request() req) {
  return this.userService.getBalance(Number(req.user.id));
}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(Number(id));
  }

  @Post()
  addUser(@Body() body: CreateUserDto) {
    return this.userService.addUser(body);
  }
    @UseGuards(AuthGuard)
@Put('profile')
updateName(@Request() req, @Body('name') name: string) {
  return this.userService.updateName(Number(req.user.id), name);
}

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.userService.updateUser(Number(id), body);
  }


  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(Number(id));
  }

}