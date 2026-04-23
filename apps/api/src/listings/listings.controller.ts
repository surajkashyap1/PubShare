import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common";

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { RolesGuard } from "../common/guards/roles.guard";
import { SessionAuthGuard } from "../common/guards/session-auth.guard";
import type { RequestUser } from "../common/request-user.interface";
import { ListingsService } from "./listings.service";

@Controller("listings")
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  list(@Query() query: Record<string, string | undefined>) {
    return this.listingsService.list(query);
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.listingsService.getById(id);
  }

  @Post()
  @UseGuards(SessionAuthGuard, RolesGuard)
  @Roles("poster", "admin")
  create(@CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.listingsService.create(user, body as never);
  }

  @Patch(":id")
  @UseGuards(SessionAuthGuard)
  update(@Param("id") id: string, @CurrentUser() user: RequestUser, @Body() body: unknown) {
    return this.listingsService.update(id, user, body as never);
  }

  @Patch(":id/close")
  @UseGuards(SessionAuthGuard)
  close(@Param("id") id: string, @CurrentUser() user: RequestUser) {
    return this.listingsService.close(id, user);
  }
}

