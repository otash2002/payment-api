import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {

  constructor(private prisma: PrismaService) {}

  async sendMoney(senderId: number, receiverId: number, amount: number) {
    
    const sender = await this.prisma.user.findUnique({
      where: { id: senderId }
    });

    const receiver = await this.prisma.user.findUnique({
      where: { id: receiverId }
    });

    if (!sender) throw new BadRequestException('Yuboruvchi topilmadi!');
    if (!receiver) throw new BadRequestException('Qabul qiluvchi topilmadi!');
    if (sender.balance < amount) throw new BadRequestException('Balans yetarli emas!');
    if (amount <= 0) throw new BadRequestException('Summa 0 dan katta bo\'lsin!');

    await this.prisma.user.update({
      where: { id: senderId },
      data: { balance: sender.balance - amount } 
    });

    await this.prisma.user.update({
      where: { id: receiverId },
      data: { balance: receiver.balance + amount } 
    });

    const payment = await this.prisma.payment.create({
      data: { senderId, receiverId, amount }
    });

    return {
      message: 'Pul muvaffaqiyatli yuborildi!',
      payment
    };
  }

  async getHistory(userId: number) {
    return this.prisma.payment.findMany({
      where: {
        OR: [
          { senderId: userId },
          { receiverId: userId }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async topUp(userId: number, amount: number) {
  
  const user = await this.prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) throw new BadRequestException('User topilmadi!');
  if (amount <= 0) throw new BadRequestException('Summa 0 dan katta bo\'lsin!');

  const updated = await this.prisma.user.update({
    where: { id: userId },
    data: { balance: user.balance + amount }
  });

  return {
    message: 'Balans to\'ldirildi!',
    balance: updated.balance
  };
}

}