import {
  ForbiddenException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import {
  createListingSchema,
  listingFiltersSchema,
  updateListingSchema,
  type CreateListingInput,
  type ListingFilters,
  type UpdateListingInput
} from "@pubshare/contracts";
import { ListingLocationMode, ListingStatus, PosterType } from "@prisma/client";

import type { RequestUser } from "../common/request-user.interface";
import { parseWithSchema } from "../common/zod.helper";
import { PrismaService } from "../database/prisma.service";

const locationModeMap: Record<string, ListingLocationMode> = {
  remote: "remote",
  "on-site": "on_site",
  hybrid: "hybrid"
};

const posterTypeMap: Record<string, PosterType> = {
  student: "student",
  doctor: "doctor",
  society: "society"
};

@Injectable()
export class ListingsService {
  constructor(private readonly prisma: PrismaService) {}

  create(user: RequestUser, payload: CreateListingInput) {
    const input = parseWithSchema(createListingSchema, payload);

    return this.prisma.listing.create({
      data: {
        ...input,
        posterId: user.id,
        status: ListingStatus.open,
        locationMode: locationModeMap[input.locationMode] as ListingLocationMode,
        posterType: posterTypeMap[input.posterType] as PosterType,
        closesAt: input.closesAt ? new Date(input.closesAt) : null
      }
    });
  }

  async list(filters: ListingFilters) {
    const parsed = parseWithSchema(listingFiltersSchema, filters);

    return this.prisma.listing.findMany({
      where: {
        status: ListingStatus.open,
        specialty: parsed.specialty ? { contains: parsed.specialty, mode: "insensitive" } : undefined,
        projectType: parsed.type ? { contains: parsed.type, mode: "insensitive" } : undefined,
        authorRole: parsed.authorRole ? { contains: parsed.authorRole, mode: "insensitive" } : undefined,
        locationMode: parsed.locationMode ? locationModeMap[parsed.locationMode] : undefined,
        posterType: parsed.posterType ? posterTypeMap[parsed.posterType] : undefined,
        OR: parsed.q
          ? [
              { title: { contains: parsed.q, mode: "insensitive" } },
              { summary: { contains: parsed.q, mode: "insensitive" } },
              { description: { contains: parsed.q, mode: "insensitive" } }
            ]
          : undefined
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  }

  async getById(id: string) {
    const listing = await this.prisma.listing.findUnique({
      where: { id },
      include: {
        poster: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            role: true
          }
        }
      }
    });

    if (!listing) {
      throw new NotFoundException("Listing not found");
    }

    return listing;
  }

  async update(id: string, user: RequestUser, payload: UpdateListingInput) {
    const input = parseWithSchema(updateListingSchema, payload);
    const listing = await this.getById(id);

    if (listing.posterId !== user.id && user.role !== "admin") {
      throw new ForbiddenException("You cannot edit this listing");
    }

    return this.prisma.listing.update({
      where: { id },
      data: {
        ...input,
        locationMode: input.locationMode ? locationModeMap[input.locationMode] : undefined,
        posterType: input.posterType ? posterTypeMap[input.posterType] : undefined,
        closesAt: input.closesAt ? new Date(input.closesAt) : undefined
      }
    });
  }

  async close(id: string, user: RequestUser) {
    const listing = await this.getById(id);

    if (listing.posterId !== user.id && user.role !== "admin") {
      throw new ForbiddenException("You cannot close this listing");
    }

    return this.prisma.listing.update({
      where: { id },
      data: {
        status: ListingStatus.closed
      }
    });
  }
}


