"use server";

import { revalidatePath } from "next/cache";
import { saveSetting, type HomeSettings, type StoreSettings } from "@/lib/settings";
import { homeSettingsSchema, storeSettingsSchema } from "@/lib/validation";

export type SettingsActionState = {
  ok: boolean;
  message: string;
};

function firstIssue(error: { issues: { message: string; path: PropertyKey[] }[] }) {
  const issue = error.issues[0];
  if (!issue) return "Données invalides.";
  return issue.path.length ? `${issue.path.join(" > ")} : ${issue.message}` : issue.message;
}

export async function saveStoreSettings(input: StoreSettings): Promise<SettingsActionState> {
  const parsed = storeSettingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: firstIssue(parsed.error) };
  try {
    await saveSetting("store", parsed.data);
    revalidatePath("/", "layout");
    return { ok: true, message: "Paramètres de la boutique enregistrés." };
  } catch (error) {
    console.error("[settings] store save failed:", error);
    return { ok: false, message: "Impossible d'enregistrer les paramètres pour le moment." };
  }
}

export async function saveHomeSettings(input: HomeSettings): Promise<SettingsActionState> {
  const parsed = homeSettingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: firstIssue(parsed.error) };
  try {
    await saveSetting("home", parsed.data);
    revalidatePath("/", "layout");
    return { ok: true, message: "Page d'accueil mise à jour — les changements sont visibles sur la boutique." };
  } catch (error) {
    console.error("[settings] home save failed:", error);
    return { ok: false, message: "Impossible d'enregistrer la page d'accueil pour le moment." };
  }
}
