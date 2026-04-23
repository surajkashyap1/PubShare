import { Injectable, NotFoundException } from "@nestjs/common";
import { upsertProfileSchema, type UpsertProfileInput } from "@pubshare/contracts";

import { parseWithSchema } from "../common/zod.helper";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class ProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  async getByUserId(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            role: true
          }
        }
      }
    });

    if (!profile) {
      throw new NotFoundException("Profile not found");
    }

    return profile;
  }

  async getPublicByUserId(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      select: {
        id: true,
        userId: true,
        headline: true,
        bio: true,
        university: true,
        linkedInUrl: true,
        specialties: true,
        researchInterests: true,
        verificationStatus: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            role: true
          }
        }
      }
    });

    if (!profile) {
      throw new NotFoundException("Profile not found");
    }

    return profile;
  }

  async upsert(userId: string, payload: UpsertProfileInput) {
    const input = parseWithSchema(upsertProfileSchema, payload);

    return this.prisma.profile.upsert({
      where: { userId },
      create: {
        userId,
        ...input
      },
      update: input
    });
  }
}
