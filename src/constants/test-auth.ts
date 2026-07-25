import type { User } from "@/types";

/** Frontend-only validation account — replace with real auth later. */
export const TEST_MEMBER_CREDENTIALS = {
  email: "demo@phaserev.com",
  password: "demo1234",
} as const;

export const TEST_MEMBER_USER: User = {
  id: "test-member-001",
  email: TEST_MEMBER_CREDENTIALS.email,
  role: "member",
  displayName: "Alex Rivera",
};
