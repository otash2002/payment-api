import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async sendOtp(phone: string) {
    const code = Math.floor(1000 + Math.random() * 9000).toString();

    const expiresAt = new Date(Date.now() + 1 * 60 * 1000);

    await this.prisma.otp.deleteMany({
      where: { phone }
    });

    await this.prisma.otp.create({
      data: { phone, code, expiresAt }
    });

    console.log(`📱 ${phone} ga OTP: ${code}`);

    return { message: 'OTP yuborildi!' };
  }

  async verifyOtp(phone: string, code: string) {
    const otp = await this.prisma.otp.findFirst({
      where: { phone, code }
    });

    if (!otp) throw new BadRequestException('OTP noto\'g\'ri!');

    if (otp.expiresAt < new Date()) {
      throw new BadRequestException('OTP muddati o\'tgan!');
    }

    await this.prisma.otp.deleteMany({ where: { phone } });

    let user = await this.prisma.user.findUnique({ where: { phone } });

    if (!user) {
      user = await this.prisma.user.create({
        data: { name: 'Yangi User', phone }
      });
    }

        const token = await this.jwt.signAsync({ id: user.id, phone: user.phone });

    return { token };
  }

}