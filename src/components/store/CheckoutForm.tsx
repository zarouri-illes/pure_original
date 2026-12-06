"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { AlertTriangle, Lock, ArrowLeft, Check } from "lucide-react";
import { checkoutAction } from "@/app/actions/checkout";
import type { ActionState } from "@/app/actions/auth";
import type { CartViewItem } from "@/components/store/CartView";
import { cn, formatMoney } from "@/lib/utils";

const initialState: ActionState = { ok: false };

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full py-4 text-sm">
      {pending ? "PLACING ORDER…" : label}
      {!pending && <Lock size={16} />}
    </button>
  );
}

export function CheckoutForm({
  items,
  subtotal,
  currency,
  codEnabled,
  onlineEnabled,
  paymentNote,
  shippingFlatRate,
  freeShippingThreshold,
  user,
}: {
  items: CartViewItem[];
  subtotal: number;
  currency: string;
  codEnabled: boolean;
  onlineEnabled: boolean;
  paymentNote: string;
  shippingFlatRate: number;
  freeShippingThreshold: number;
  user: { name: string; email: string; phone: string } | null;
}) {
  const [state, formAction] = useActionState(checkoutAction, initialState);
  const [submissionId] = useState(() =>
    typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()),
  );
  const shipping = subtotal >= freeShippingThreshold && freeShippingThreshold > 0 ? 0 : shippingFlatRate;
  const hasIssues = items.some((item) => !item.available || item.exceedsStock);

  return (
    <form action={formAction} className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <input type="hidden" name="submissionId" value={submissionId} />

      <div className="space-y-6">
        {state.errors?.form && (
          <div className="flex gap-3 border border-danger/40 bg-danger/10 p-4 text-sm text-danger">
            <AlertTriangle size={18} className="shrink-0" /> {state.errors.form}
          </div>
        )}

        <fieldset className="surface-card p-6">
          <legend className="display px-1 text-xl text-chalk">01 · CONTACT</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="customerName" defaultValue={user?.name} error={state.errors?.customerName} required />
            <Field label="Phone number" name="customerPhone" defaultValue={user?.phone} error={state.errors?.customerPhone} required />
            <div className="sm:col-span-2">
              <Field label="Email address" name="customerEmail" type="email" defaultValue={user?.email} error={state.errors?.customerEmail} required />
            </div>
          </div>
        </fieldset>

        <fieldset className="surface-card p-6">
          <legend className="display px-1 text-xl text-chalk">02 · DELIVERY</legend>
          <Field label="Full delivery address" name="shippingAddress" error={state.errors?.shippingAddress} required placeholder="Street, number, city, postal code" />
          <p className="mt-3 text-xs text-muted">Include any details that will help us find you.</p>
        </fieldset>

        <fieldset className="surface-card p-6">
          <legend className="display px-1 text-xl text-chalk">03 · SHIPPING</legend>
          <div className="flex items-start gap-3 border border-line p-4">
            <Check size={18} className="mt-0.5 shrink-0 text-mustard" />
            <div>
              <p className="text-sm font-semibold text-chalk">Standard delivery</p>
              <p className="mt-1 text-xs text-muted">
                {shipping === 0 ? "Free shipping unlocked on this order." : `Estimated shipping: ${formatMoney(shippingFlatRate, currency)}. Final cost confirmed below.`}
              </p>
            </div>
          </div>
        </fieldset>

        <fieldset className="surface-card p-6">
          <legend className="display px-1 text-xl text-chalk">04 · PAYMENT</legend>
          <div className="space-y-2">
            <PaymentOption
              id="cod"
              value="COD"
              label="Cash on delivery"
              detail="Pay when your order arrives"
              disabled={!codEnabled}
              defaultChecked={codEnabled}
            />
            <PaymentOption
              id="online"
              value="ONLINE"
              label="Online payment"
              detail={onlineEnabled ? "Secure online payment" : "Not yet configured"}
              disabled={!onlineEnabled}
            />
            <PaymentOption
              id="bank"
              value="BANK_TRANSFER"
              label="Bank transfer"
              detail={onlineEnabled ? "Details provided after confirmation" : "Not yet configured"}
              disabled={!onlineEnabled}
            />
          </div>
          {state.errors?.paymentMethod && <p className="field-error">{state.errors.paymentMethod}</p>}
          <p className="mt-4 text-xs leading-relaxed text-muted">{paymentNote}</p>
          <div className="mt-5">
            <label className="field-label" htmlFor="discount">Discount code (optional)</label>
            <input id="discount" name="discountCode" className="field uppercase" placeholder="e.g. WELCOME10" />
            <p className="mt-2 text-[11px] text-muted">Try WELCOME10 or VINTAGE15.</p>
          </div>
        </fieldset>

        <fieldset className="surface-card p-6">
          <legend className="display px-1 text-xl text-chalk">05 · NOTES</legend>
          <label className="field-label" htmlFor="customerNote">Order note (optional)</label>
          <textarea id="customerNote" name="customerNote" rows={3} className="field resize-none" placeholder="Anything we should know?" />
        </fieldset>
      </div>

      <aside className="h-fit lg:sticky lg:top-28">
        <div className="border border-line bg-charcoal p-6">
          <h2 className="display text-2xl text-chalk">YOUR ORDER</h2>
          <div className="mt-5 max-h-72 space-y-4 overflow-y-auto border-b border-line pb-5">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="relative h-16 w-14 shrink-0 bg-[#e8e6e1]">
                  <Image src={item.image} alt={item.productName} fill sizes="56px" className="object-cover" />
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-mustard text-[10px] font-bold text-ink">{item.quantity}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-chalk">{item.productName}</p>
                  {item.variantName && <p className="text-[11px] text-muted">Size {item.variantName}</p>}
                </div>
                <p className="text-xs font-bold text-chalk">{formatMoney(item.lineTotal, currency)}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2.5 text-sm">
            <div className="flex justify-between text-muted"><span>Subtotal</span><span className="text-chalk">{formatMoney(subtotal, currency)}</span></div>
            <div className="flex justify-between text-muted"><span>Shipping</span><span className="text-chalk">{shipping === 0 ? "Free" : formatMoney(shipping, currency)}</span></div>
            <div className="flex justify-between text-muted"><span>Discount</span><span className="text-chalk">Applied on submit</span></div>
          </div>
          <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Total</span>
            <span className="display text-2xl text-mustard">{formatMoney(subtotal + shipping, currency)}</span>
          </div>
          <p className="mt-2 text-[11px] text-muted">Discount applied when your order is placed.</p>

          <div className="mt-6">
            {hasIssues ? (
              <Link href="/cart" className="btn-outline w-full py-4">REVIEW BAG FIRST</Link>
            ) : (
              <SubmitButton label="PLACE ORDER" />
            )}
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-muted">
            <Lock size={12} /> Secure · no fake payment screens
          </p>
        </div>
        <Link href="/cart" className="mt-5 inline-flex items-center gap-2 text-sm text-muted hover:text-mustard"><ArrowLeft size={16} /> BACK TO BAG</Link>
      </aside>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  error,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} className={cn("field", error && "border-danger")} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

function PaymentOption({
  id,
  value,
  label,
  detail,
  disabled,
  defaultChecked,
}: {
  id: string;
  value: string;
  label: string;
  detail: string;
  disabled: boolean;
  defaultChecked?: boolean;
}) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 border p-4 transition-colors", disabled ? "cursor-not-allowed border-line opacity-50" : "border-line hover:border-mustard")}>
      <input type="radio" id={id} name="paymentMethod" value={value} disabled={disabled} defaultChecked={defaultChecked} className="mt-1 h-4 w-4 accent-[#F5B900]" />
      <span>
        <span className="block text-sm font-semibold text-chalk">{label}</span>
        <span className="mt-0.5 block text-xs text-muted">{detail}</span>
      </span>
    </label>
  );
}
