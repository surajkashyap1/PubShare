import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { AdminModule } from "./admin/admin.module";
import { ApplicationsModule } from "./applications/applications.module";
import { AuthModule } from "./auth/auth.module";
import { RolesGuard } from "./common/guards/roles.guard";
import { SessionAuthGuard } from "./common/guards/session-auth.guard";
import { validateEnv } from "./config/env";
import { PrismaModule } from "./database/prisma.module";
import { ListingsModule } from "./listings/listings.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { ProfilesModule } from "./profiles/profiles.module";
import { UsersModule } from "./users/users.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    ProfilesModule,
    ListingsModule,
    ApplicationsModule,
    NotificationsModule,
    AdminModule
  ],
  providers: [SessionAuthGuard, RolesGuard]
})
export class AppModule {}
