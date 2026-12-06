"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { getCart } from "@/lib/cart";
import { getStoreSettings } from "@/lib/settings";
import { createOrderFromCart } from "@/lib/orders";
import { checkoutSchema, fieldErrors } from "@/lib/validation";
import type { ActionState } from "@/app/actions/auth";

const submissions = new Map<string, number>();

export async function checkoutAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = checkoutSchema.safeParse({
    customerName: String(formData.get("customerName") ?? ""),
    customerEmail: String(formData.get("customerEmail") ?? ""),
    customerPhone: String(formData.get("customerPhone") ?? ""),
    shippingAddress: String(formData.get("shippingAddress") ?? ""),
    paymentMethod: String(formData.get("paymentMethod") ?? ""),
    customerNote: String(formData.get("customerNote") ?? ""),
    discountCode: String(formData.get("discountCode") ?? ""),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };

  const settings = await getStoreSettings();
  if (parsed.data.paymentMethod === "COD" && !settings.codEnabled) {
    return { ok: false, errors: { paymentMethod: "Cash on delivery is not available." } };
  }
  if (parsed.data.paymentMethod !== "COD" && !settings.onlinePaymentsEnabled) {
    return { ok: false, errors: { paymentMethod: "This payment method is not configured yet." } };
  }

  const submissionId = String(formData.get("submissionId") ?? "");
  if (!submissionId || submissions.has(submissionId)) {
    return { ok: false, errors: { form: "This order has already been submitted. Please refresh to try again." } };
  }

  const session = await getSession();
  const cart = await getCart(session?.userId ?? null);
  if (!cart || cart.items.length === 0) return { ok: false, errors: { form: "Your bag is empty." } };

  try {
    const order = await createOrderFromCart({
      cartId: cart.id,
      userId: session?.userId ?? null,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      shippingAddress: parsed.data.shippingAddress,
      paymentMethod: parsed.data.paymentMethod,
      customerNote: parsed.data.customerNote,
      discountCode: parsed.data.discountCode,
    });
    submissions.set(submissionId, Date.now());
    setTimeout(() => submissions.delete(submissionId), 10 * 60 * 1000);
    revalidatePath("/", "layout");
    revalidatePath("/admin");
    redirect(`/checkout/success?order=${order.orderNumber}`);
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error && String(error.digest).startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    return {
      ok: false,
      errors: { form: error instanceof Error ? error.message : "We could not place your order." },
    };
  }
}
