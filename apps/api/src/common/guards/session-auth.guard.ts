import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException
} from "@nestjs/common";

import { AuthService } from "../../auth/auth.service";

@Injectable()
export class SessionAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{
      cookies?: Record<string, string>;
      user?: unknown;
    }>();
    const token = request.cookies?.pubshare_session;

    if (!token) {
      throw new UnauthorizedException("Authentication required");
    }

    request.user = await this.authService.getUserFromToken(token);
    return true;
  }
}

