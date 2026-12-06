"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => (
        <div key={item.question}>
          <button
            onClick={() => setOpen(open === index ? null : index)}
            aria-expanded={open === index}
            className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-chalk hover:text-mustard"
          >
            <span>{item.question}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-mustard">
              {open === index ? <Minus size={15} /> : <Plus size={15} />}
            </span>
          </button>
          <div className={cn("grid transition-all duration-300", open === index ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden"><p className="max-w-2xl text-sm leading-relaxed text-muted">{item.answer}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
