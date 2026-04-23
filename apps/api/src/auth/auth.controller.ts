import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Res,
  UseGuards
} from "@nestjs/common";
import type { Response } from "express";

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { SessionAuthGuard } from "../common/guards/session-auth.guard";
import type { RequestUser } from "../common/request-user.interface";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("signup")
  async signUp(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const result = await this.authService.signUp(body as never);
    this.attachSessionCookie(response, result.token);
    return result.user;
  }

  @Post("login")
  async login(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const result = await this.authService.signIn(body as never);
    this.attachSessionCookie(response, result.token);
    return result.user;
  }

  @Post("logout")
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie("pubshare_session");
  }

  @Post("verify-email")
  @UseGuards(SessionAuthGuard)
  async verifyEmail(@CurrentUser() user: RequestUser) {
    return this.authService.verifyEmail(user.id);
  }

  @Get("me")
  @UseGuards(SessionAuthGuard)
  me(@CurrentUser() user: RequestUser) {
    return user;
  }

  private attachSessionCookie(response: Response, token: string) {
    response.cookie("pubshare_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
  }
}
