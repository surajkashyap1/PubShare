import { Injectable, NotFoundException } from "@nestjs/common";
import { createAdminReviewSchema, type CreateAdminReviewInput } from "@pubshare/contracts";

import type { RequestUser } from "../common/request-user.interface";
import { parseWithSchema } from "../common/zod.helper";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async dashboard() {
    const [users, listings, pendingProfiles, openListings] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.listing.count(),
      this.prisma.profile.count({
        where: {
          verificationStatus: "pending"
        }
      }),
      this.prisma.listing.count({
        where: {
          status: "open"
        }
      })
    ]);

    return {
      users,
      listings,
      pendingProfiles,
      openListings
    };
  }

  async createReview(user: RequestUser, payload: CreateAdminReviewInput) {
    const input = parseWithSchema(createAdminReviewSchema, payload);

    if (input.subjectType === "user") {
      const profile = await this.prisma.profile.findUnique({
        where: { userId: input.subjectId }
      });

      if (!profile) {
        throw new NotFoundException("Profile not found for review");
      }

      await this.prisma.profile.update({
        where: { userId: input.subjectId },
        data: {
          verificationStatus: input.outcome
        }
      });
    }

    return this.prisma.adminReview.create({
      data: {
        reviewerId: user.id,
        subjectType: input.subjectType,
        subjectId: input.subjectId,
        notes: input.notes,
        outcome: input.outcome
      }
    });
  }
}

