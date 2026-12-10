"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <AlertTriangle size={40} className="text-danger" />
      <h1 className="display mt-6 text-4xl">SOMETHING WENT WRONG</h1>
      <p className="mt-3 max-w-md text-sm text-muted">We couldn&apos;t load this page. Your bag and orders are safe — try again.</p>
      <button onClick={reset} className="btn-primary mt-8">TRY AGAIN</button>
    </div>
  );
}
