import {
  ForbiddenException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import {
  createApplicationSchema,
  updateApplicationStatusSchema,
  type CreateApplicationInput,
  type UpdateApplicationStatusInput
} from "@pubshare/contracts";
import { ApplicationStatus, ListingStatus } from "@prisma/client";

import type { RequestUser } from "../common/request-user.interface";
import { parseWithSchema } from "../common/zod.helper";
import { PrismaService } from "../database/prisma.service";
import { NotificationsService } from "../notifications/notifications.service";

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService
  ) {}

  async create(user: RequestUser, payload: CreateApplicationInput) {
    const input = parseWithSchema(createApplicationSchema, payload);
    const listing = await this.prisma.listing.findUnique({
      where: { id: input.listingId }
    });

    if (!listing || listing.status !== ListingStatus.open) {
      throw new NotFoundException("This listing is not available for applications");
    }

    if (user.role !== "student" && user.role !== "admin") {
      throw new ForbiddenException("Only students can apply to projects");
    }

    const application = await this.prisma.application.create({
      data: {
        listingId: input.listingId,
        applicantId: user.id,
        statement: input.statement
      }
    });

    await this.notificationsService.create(
      listing.posterId,
      "New application received",
      `A new applicant has applied to ${listing.title}.`
    );

    return application;
  }

  listForUser(user: RequestUser) {
    if (user.role === "poster") {
      return this.prisma.application.findMany({
        where: {
          listing: {
            posterId: user.id
          }
        },
        include: {
          listing: true,
          applicant: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: "desc" }
      });
    }

    return this.prisma.application.findMany({
      where: { applicantId: user.id },
      include: { listing: true },
      orderBy: { createdAt: "desc" }
    });
  }

  async updateStatus(id: string, user: RequestUser, payload: UpdateApplicationStatusInput) {
    const input = parseWithSchema(updateApplicationStatusSchema, payload);
    const application = await this.prisma.application.findUnique({
      where: { id },
      include: {
        listing: true
      }
    });

    if (!application) {
      throw new NotFoundException("Application not found");
    }

    if (application.listing.posterId !== user.id && user.role !== "admin") {
      throw new ForbiddenException("You cannot review this application");
    }

    const nextStatus = input.status as ApplicationStatus;
    const updated = await this.prisma.application.update({
      where: { id },
      data: {
        status: nextStatus
      }
    });

    await this.notificationsService.create(
      application.applicantId,
      "Application status updated",
      `Your application for ${application.listing.title} is now ${nextStatus.replace("_", " ")}.`
    );

    return updated;
  }
}

