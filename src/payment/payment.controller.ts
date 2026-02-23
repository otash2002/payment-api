import { Controller, Post, Get, Body, Request, UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('payment')
export class PaymentController {

  constructor(private paymentService: PaymentService) {}

  @UseGuards(AuthGuard)
  @Post('send')
  sendMoney(@Request() req, @Body() body: any) {
    return this.paymentService.sendMoney(
      req.user.id,      
      body.receiverId,
      body.amount,
    );
  }

  @UseGuards(AuthGuard)
  @Get('history')
  getHistory(@Request() req) {
    return this.paymentService.getHistory(req.user.id);
  }

  @UseGuards(AuthGuard)
@Post('topup')
topUp(@Request() req, @Body() body: any) {
  return this.paymentService.topUp(req.user.id, body.amount);
}

}
