import {
  ConflictException,
  Injectable,
  UnauthorizedException
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import {
  authUserSchema,
  signInSchema,
  signUpSchema,
  type SignInInput,
  type SignUpInput
} from "@pubshare/contracts";
import * as bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";

import type { RequestUser } from "../common/request-user.interface";
import { parseWithSchema } from "../common/zod.helper";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  async signUp(payload: SignUpInput) {
    const input = parseWithSchema(signUpSchema, payload);
    const existingUser = await this.usersService.findByEmail(input.email);

    if (existingUser) {
      throw new ConflictException("An account with this email already exists");
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await this.usersService.createUser({
      ...input,
      passwordHash,
      role: input.role as UserRole
    });

    const authUser = authUserSchema.parse({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      emailVerified: user.emailVerified
    });

    return {
      user: authUser,
      token: await this.jwtService.signAsync({ sub: user.id })
    };
  }

  async signIn(payload: SignInInput) {
    const input = parseWithSchema(signInSchema, payload);
    const user = await this.usersService.findByEmail(input.email);

    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return {
      user: authUserSchema.parse({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        emailVerified: user.emailVerified
      }),
      token: await this.jwtService.signAsync({ sub: user.id })
    };
  }

  async verifyEmail(userId: string) {
    const user = await this.usersService.verifyEmail(userId);

    return authUserSchema.parse({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      emailVerified: user.emailVerified
    });
  }

  async getUserFromToken(token: string): Promise<RequestUser> {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: string }>(token);
      const user = await this.usersService.findById(payload.sub);

      if (!user) {
        throw new UnauthorizedException("Session is no longer valid");
      }

      return {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName
      };
    } catch {
      throw new UnauthorizedException("Session is invalid or expired");
    }
  }
}

