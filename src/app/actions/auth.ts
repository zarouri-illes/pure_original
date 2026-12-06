"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import {
  createSession,
  destroySession,
  getSession,
  hashPassword,
  verifyPassword,
  isAdminRole,
} from "@/lib/auth";
import { registerSchema, loginSchema, fieldErrors } from "@/lib/validation";

export type ActionState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function registerAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };

  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (existing) return { ok: false, errors: { email: "An account with this email already exists." } };

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash: await hashPassword(parsed.data.password),
      phone: parsed.data.phone || null,
      role: "CUSTOMER",
    },
  });

  await createSession({ userId: user.id, role: user.role, name: user.name });
  const next = String(formData.get("next") ?? "/account");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/account");
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !user.isActive || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { ok: false, errors: { form: "Incorrect email or password." } };
  }

  await createSession({ userId: user.id, role: user.role, name: user.name });
  const next = String(formData.get("next") ?? "");
  if (isAdminRole(user.role)) redirect(next.startsWith("/admin") ? next : "/admin");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/account");
}

export async function adminLoginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !user.isActive || !isAdminRole(user.role)) {
    return { ok: false, errors: { form: "Incorrect admin credentials." } };
  }
  if (!(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { ok: false, errors: { form: "Incorrect admin credentials." } };
  }
  await createSession({ userId: user.id, role: user.role, name: user.name });
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function updateProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Please sign in." };
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  if (name.length < 2) return { ok: false, errors: { name: "Enter your name." } };
  await prisma.user.update({ where: { id: session.userId }, data: { name, phone: phone || null } });
  await createSession({ userId: session.userId, role: session.role, name });
  revalidatePath("/account");
  return { ok: true, message: "Profile updated." };
}
