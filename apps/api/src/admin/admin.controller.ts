import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { RolesGuard } from "../common/guards/roles.guard";
import { SessionAuthGuard } from "../common/guards/session-auth.guard";
import type { RequestUser } from "../common/request-user.interface";
import { AdminService } from "./admin.service";

@Controller("admin")
@UseGuards(SessionAuthGuard, RolesGuard)
@Roles("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("dashboard")
  dashboard() {
    return this.adminService.dashboard();
  }

  @Post("reviews")
  createReview(@CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.adminService.createReview(user, body as never);
  }
}

