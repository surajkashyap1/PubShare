import { Body, Controller, Get, Param, Put, UseGuards } from "@nestjs/common";

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { SessionAuthGuard } from "../common/guards/session-auth.guard";
import type { RequestUser } from "../common/request-user.interface";
import { ProfilesService } from "./profiles.service";

@Controller("profiles")
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get("me")
  @UseGuards(SessionAuthGuard)
  getOwnProfile(@CurrentUser() user: RequestUser) {
    return this.profilesService.getByUserId(user.id);
  }

  @Put("me")
  @UseGuards(SessionAuthGuard)
  updateOwnProfile(@CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.profilesService.upsert(user.id, body as never);
  }

  @Get(":userId")
  getProfile(@Param("userId") userId: string) {
    return this.profilesService.getPublicByUserId(userId);
  }
}
