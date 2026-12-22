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
      <h1 className="display mt-6 text-4xl">UNE ERREUR EST SURVENUE</h1>
      <p className="mt-3 max-w-md text-sm text-muted">Nous n&apos;avons pas pu charger cette page. Ton panier et tes commandes sont en sécurité — réessaie.</p>
      <button onClick={reset} className="btn-primary mt-8">RÉESSAYER</button>
    </div>
  );
}
