"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FrostedCard } from "@/components/common/frosted-card";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <FrostedCard className="max-w-md p-6 text-center">
        <TriangleAlert className="text-brand-error mx-auto mb-3 size-7 stroke-[1.5]" />
        <h1 className="text-base font-medium tracking-tight">
          Une erreur s&apos;est produite
        </h1>
        <p className="text-on-surface-variant mt-2 text-sm">
          Une exception inattendue a interrompu cette page. Vous pouvez réessayer
          ou recharger la console.
        </p>
        {error.digest ? (
          <p className="text-on-surface-variant mt-2 font-mono text-[11px]">
            Référence : {error.digest}
          </p>
        ) : null}
        <div className="mt-4 flex justify-center gap-2">
          <Button variant="outline" size="sm" onClick={() => reset()}>
            Réessayer
          </Button>
          <Button
            size="sm"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
          >
            Retour au tableau de bord
          </Button>
        </div>
      </FrostedCard>
    </div>
  );
}
