import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private jwt: JwtService) {}

  async canActivate(context) {
  const request = context.switchToHttp().getRequest();
  
  const token = request.headers['authorization']?.split(' ')[1];

  if (!token) {
    throw new UnauthorizedException('Iltimos login qiling!');
  }

  const user = await this.jwt.verifyAsync(token, { secret: 'SECRET_KEY' });
  request.user = user;

  return true; 
}
}