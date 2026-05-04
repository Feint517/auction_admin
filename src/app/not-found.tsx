import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FrostedCard } from "@/components/common/frosted-card";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <FrostedCard className="max-w-md p-6 text-center">
        <Compass className="text-brand-primary mx-auto mb-3 size-7 stroke-[1.5]" />
        <p className="text-on-surface-variant text-xs tracking-wide uppercase">
          404
        </p>
        <h1 className="mt-1 text-base font-medium tracking-tight">
          Page introuvable
        </h1>
        <p className="text-on-surface-variant mt-2 text-sm">
          La ressource que vous cherchez n&apos;existe pas ou a été supprimée.
        </p>
        <Button
          size="sm"
          className="mt-4"
          render={<Link href="/dashboard" />}
        >
          Retour au tableau de bord
        </Button>
      </FrostedCard>
    </div>
  );
}
