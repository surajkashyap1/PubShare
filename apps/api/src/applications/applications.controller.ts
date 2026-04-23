import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { SessionAuthGuard } from "../common/guards/session-auth.guard";
import type { RequestUser } from "../common/request-user.interface";
import { ApplicationsService } from "./applications.service";

@Controller("applications")
@UseGuards(SessionAuthGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get()
  list(@CurrentUser() user: RequestUser) {
    return this.applicationsService.listForUser(user);
  }

  @Post()
  create(@CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.applicationsService.create(user, body as never);
  }

  @Patch(":id/status")
  updateStatus(@Param("id") id: string, @CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.applicationsService.updateStatus(id, user, body as never);
  }
}

