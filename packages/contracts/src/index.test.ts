import { describe, expect, it } from "vitest";

import { signUpSchema } from "./auth";

describe("contracts", () => {
  it("validates signup payloads", () => {
    const parsed = signUpSchema.parse({
      email: "student@example.com",
      password: "password123",
      firstName: "Asha",
      lastName: "Khan",
      role: "student"
    });

    expect(parsed.role).toBe("student");
  });
});

