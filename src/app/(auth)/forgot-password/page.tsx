import Link from "next/link";

import { Button } from "@/components/ui/button";
import { FrostedCard } from "@/components/common/frosted-card";

export default function ForgotPasswordPage() {
  return (
    <FrostedCard className="bg-surface/80 p-6 backdrop-blur-2xl">
      <h1 className="text-lg font-medium tracking-tight">Mot de passe oublié</h1>
      <p className="text-on-surface-variant mt-1 text-sm">
        Saisissez votre e-mail pour recevoir un lien de réinitialisation.
      </p>

      <form className="mt-5 space-y-3">
        <div className="space-y-1">
          <label
            htmlFor="email"
            className="text-on-surface text-xs font-medium"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@marketplace.cg"
            className="bg-surface-container-low/70 border-outline-variant/60 focus:border-brand-primary focus:ring-brand-primary/30 placeholder:text-on-surface-variant h-9 w-full rounded-full border px-3.5 text-sm outline-none transition-colors focus:ring-3"
          />
        </div>

        <Button type="submit" className="mt-2 w-full" size="lg">
          Envoyer le lien
        </Button>
      </form>

      <div className="mt-5 text-center text-[11px]">
        <Link href="/login" className="text-brand-primary hover:underline">
          Retour à la connexion
        </Link>
      </div>
    </FrostedCard>
  );
}
