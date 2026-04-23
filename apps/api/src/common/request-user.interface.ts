import type { UserRole } from "@pubshare/contracts";

export interface RequestUser {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}

