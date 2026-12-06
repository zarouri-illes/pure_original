"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { contactSchema, fieldErrors } from "@/lib/validation";
import type { ActionState } from "@/app/actions/auth";

export async function toggleWishlistAction(productId: string): Promise<{ ok: boolean; saved: boolean; message: string }> {
  const session = await getSession();
  if (!session) return { ok: false, saved: false, message: "Sign in to save favourites." };
  const existing = await prisma.wishlistItem.findUnique({
    where: { userId_productId: { userId: session.userId, productId } },
  });
  if (existing) {
    await prisma.wishlistItem.delete({ where: { id: existing.id } });
    revalidatePath("/wishlist");
    return { ok: true, saved: false, message: "Removed from favourites." };
  }
  await prisma.wishlistItem.create({ data: { userId: session.userId, productId } });
  revalidatePath("/wishlist");
  return { ok: true, saved: true, message: "Saved to favourites." };
}

export async function contactAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = contactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  if (parsed.data.website) return { ok: false, errors: { form: "Message could not be sent." } };

  const session = await getSession();
  await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      message: parsed.data.message,
      userId: session?.userId ?? null,
    },
  });
  revalidatePath("/admin/messages");
  return { ok: true, message: "Thanks — your message has been sent. We'll get back to you soon." };
}

export async function forgotPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) return { ok: false, errors: { email: "Enter your email." } };
  return {
    ok: true,
    message:
      "If an account exists for that email, a password reset link would be sent once an email service is configured.",
  };
}

export async function requireAccount() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account");
  return session;
}
