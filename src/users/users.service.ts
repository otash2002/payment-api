import { Injectable , BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {

  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findActive() {
    return this.prisma.user.findMany({
      where: { active: true }
    });
  }

  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id }
    });
  }

  async addUser(data: any) {
    return this.prisma.user.create({
      data: {
        name: data.name,
        phone: data.phone,  
      }
    });
  }

  async updateName(userId: number, name: string) {
  return this.prisma.user.update({
    where: { id: userId },
    data: { name }
  });
}

  async updateUser(id: number, data: any) {
    return this.prisma.user.update({
      where: { id },
      data: {
        name: data.name,
        phone: data.phone, 
      }
    });
  }

  async deleteUser(id: number) {
    return this.prisma.user.delete({
      where: { id }
    });
  }

  async getBalance(userId: number) {
  const user = await this.prisma.user.findUnique({
    where: { id: userId },
    select: {
      name: true,
      phone: true,
      balance: true,
    }
  });

  if (!user) throw new BadRequestException('User topilmadi!');

  return user;
}

}