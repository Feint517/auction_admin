import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";
import { ADMIN_USERS } from "@/lib/mock/seed";

export default function ProfilePage() {
  const admin = ADMIN_USERS[0];

  const inputClass =
    "h-9 w-full rounded-full border border-outline-variant bg-surface px-3.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";
  const labelClass =
    "text-on-surface-variant text-[11px] tracking-wide uppercase";

  return (
    <div className="space-y-4">
      <FrostedCard className="p-5">
        <h2 className="text-sm font-medium">Profil</h2>
        <p className="text-on-surface-variant mt-1 text-xs">
          Vos informations personnelles. Mises à jour lors de la prochaine
          connexion.
        </p>
        <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="full_name">
              Nom complet
            </label>
            <input
              id="full_name"
              defaultValue={admin.fullName}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              defaultValue={admin.email}
              className={inputClass}
              readOnly
            />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm">
              Annuler
            </Button>
            <Button type="submit" size="sm">
              Enregistrer
            </Button>
          </div>
        </form>
      </FrostedCard>

      <FrostedCard className="p-5">
        <h2 className="text-sm font-medium">Mot de passe</h2>
        <p className="text-on-surface-variant mt-1 text-xs">
          Changez votre mot de passe. Vous serez déconnecté des autres sessions.
        </p>
        <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cur_pass">
              Mot de passe actuel
            </label>
            <input id="cur_pass" type="password" className={inputClass} />
          </div>
          <div className="hidden sm:block" />
          <div>
            <label className={labelClass} htmlFor="new_pass">
              Nouveau mot de passe
            </label>
            <input id="new_pass" type="password" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="confirm_pass">
              Confirmer
            </label>
            <input
              id="confirm_pass"
              type="password"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" size="sm">
              Changer le mot de passe
            </Button>
          </div>
        </form>
      </FrostedCard>
    </div>
  );
}
