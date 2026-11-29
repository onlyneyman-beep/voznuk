import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "portfolio_admin";
const PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

export function tokenFor(password: string): string {
  return crypto.createHash("sha256").update(`portfolio-admin::${password}`).digest("hex");
}

export function adminPassword(): string {
  return PASSWORD;
}

export function validToken(): string {
  return tokenFor(PASSWORD);
}

export async function isAuthed(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === validToken();
}
