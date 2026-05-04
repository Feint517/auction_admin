"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { FrostedCard } from "@/components/common/frosted-card";

export default function LoginPage() {
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <FrostedCard className="bg-surface/80 p-6 backdrop-blur-2xl">
      <h1 className="text-lg font-medium tracking-tight">Connexion</h1>
      <p className="text-on-surface-variant mt-1 text-sm">
        Accédez à votre console d&apos;administration.
      </p>

      <form className="mt-5 space-y-3" onSubmit={onSubmit}>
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
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-on-surface text-xs font-medium"
            >
              Mot de passe
            </label>
            <Link
              href="/forgot-password"
              className="text-brand-primary text-xs hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="bg-surface-container-low/70 border-outline-variant/60 focus:border-brand-primary focus:ring-brand-primary/30 h-9 w-full rounded-full border px-3.5 text-sm outline-none transition-colors focus:ring-3"
          />
        </div>

        <Button type="submit" className="mt-2 w-full" size="lg">
          Se connecter
        </Button>
      </form>
    </FrostedCard>
  );
}
