"use server";

import { getDbAsync } from "@/db";
import { messages as messagesTable } from "@/db/schema";
import { contactSchema, fieldErrors } from "@/lib/validation";

export type ContactActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};

export async function submitContactMessage(input: unknown): Promise<ContactActionState> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Vérifie les champs du message.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }
  const data = parsed.data;
  if (data.website) {
    return { ok: false, message: "Message refusé." };
  }

  try {
    const db = await getDbAsync();
    await db.insert(messagesTable).values({
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
      status: "NEW",
      createdAt: new Date().toISOString(),
    });
    return { ok: true, message: "Message envoyé. Nous te répondrons rapidement." };
  } catch (error) {
    console.error("[contact] insert failed:", error);
    return { ok: false, message: "Impossible d'enregistrer le message pour le moment." };
  }
}
