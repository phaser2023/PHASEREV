import { TEST_MEMBER_CREDENTIALS, TEST_MEMBER_USER } from "@/constants/test-auth";
import type { User } from "@/types";

export function validateMemberCredentials(
  email: string,
  password: string,
): User | null {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === TEST_MEMBER_CREDENTIALS.email &&
    password === TEST_MEMBER_CREDENTIALS.password
  ) {
    return TEST_MEMBER_USER;
  }

  return null;
}
