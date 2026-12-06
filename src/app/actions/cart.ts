"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import {
  addToCart,
  removeCartItem,
  updateCartItem,
  getCartItemCount,
} from "@/lib/cart";

type Result = { ok: boolean; message: string; count: number };

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export async function addToCartAction(
  productId: string,
  variantId: string | null,
  quantity: number,
): Promise<Result> {
  try {
    const session = await getSession();
    const count = await addToCart(productId, variantId, quantity, session?.userId ?? null);
    revalidatePath("/", "layout");
    return { ok: true, message: "Added to your bag.", count };
  } catch (error) {
    return { ok: false, message: errorMessage(error), count: 0 };
  }
}

export async function updateCartItemAction(itemId: string, quantity: number): Promise<Result> {
  try {
    const session = await getSession();
    await updateCartItem(itemId, quantity, session?.userId ?? null);
    revalidatePath("/", "layout");
    return { ok: true, message: "Bag updated.", count: 0 };
  } catch (error) {
    return { ok: false, message: errorMessage(error), count: 0 };
  }
}

export async function removeCartItemAction(itemId: string): Promise<Result> {
  try {
    const session = await getSession();
    await removeCartItem(itemId, session?.userId ?? null);
    revalidatePath("/", "layout");
    return { ok: true, message: "Item removed.", count: 0 };
  } catch (error) {
    return { ok: false, message: errorMessage(error), count: 0 };
  }
}

export async function getCartCountAction(): Promise<number> {
  const session = await getSession();
  const { getCart } = await import("@/lib/cart");
  const cart = await getCart(session?.userId ?? null);
  return cart ? await getCartItemCount(cart.id) : 0;
}
