import { Injectable } from "@nestjs/common";
import { Prisma, UserRole } from "@prisma/client";

import { PrismaService } from "../database/prisma.service";

interface CreateUserInput {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { profile: true }
    });
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { profile: true }
    });
  }

  createUser(input: CreateUserInput) {
    return this.prisma.user.create({
      data: {
        ...input,
        profile: {
          create: {
            headline: "",
            bio: ""
          }
        }
      },
      include: { profile: true }
    });
  }

  verifyEmail(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: {
        emailVerified: true,
        emailVerificationAt: new Date(),
        profile: {
          update: {
            verificationStatus: "verified"
          }
        }
      },
      include: { profile: true }
    });
  }

  listUsers(params?: Prisma.UserFindManyArgs) {
    return this.prisma.user.findMany(params);
  }
}

