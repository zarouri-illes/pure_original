"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = { id: number; message: string; type: "success" | "error" | "info" };

const ToastContext = createContext<{
  toast: (message: string, type?: Toast["type"]) => void;
} | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => setToasts((current) => current.filter((t) => t.id !== id)), 3600);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 40, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex items-start gap-3 border border-line bg-charcoal px-4 py-3 shadow-xl"
              role="status"
            >
              <span
                className={cn(
                  "mt-0.5 shrink-0",
                  item.type === "success" && "text-mustard",
                  item.type === "error" && "text-danger",
                  item.type === "info" && "text-chalk",
                )}
              >
                {item.type === "success" ? (
                  <Check size={18} />
                ) : item.type === "error" ? (
                  <AlertTriangle size={18} />
                ) : (
                  <X size={18} />
                )}
              </span>
              <p className="flex-1 text-sm leading-snug text-chalk">{item.message}</p>
              <button
                aria-label="Dismiss message"
                onClick={() => setToasts((current) => current.filter((t) => t.id !== item.id))}
                className="text-muted transition-colors hover:text-chalk"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
