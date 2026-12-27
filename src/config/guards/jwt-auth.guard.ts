import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { JsonWebTokenError, TokenExpiredError } from '@nestjs/jwt';
import { IAuthUser } from '@/lib/interfaces/common.interace';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    return super.canActivate(context);
  }

  handleRequest<TUser = IAuthUser>(
    err: any,
    user: TUser | null,
    info: unknown,
  ): TUser {
    if (info instanceof TokenExpiredError) {
      throw new UnauthorizedException({
        error: 'TOKEN_EXPIRED',
        message: 'Access token is expired',
      });
    }

    if (info instanceof JsonWebTokenError) {
      throw new UnauthorizedException({
        error: 'INVALID_TOKEN',
        message: 'Access token is invalid',
      });
    }

    if (!user) {
      throw new UnauthorizedException({
        error: 'TOKEN_NOT_PROVIDED',
        message: 'Access token is not provided',
      });
    }

    if (err) {
      throw err;
    }

    return user;
  }
}
