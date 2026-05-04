import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";

const inputClass =
  "h-9 w-full rounded-full border border-outline-variant bg-surface px-3.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";
const labelClass =
  "text-on-surface-variant text-[11px] tracking-wide uppercase";

export default function GeneralSettingsPage() {
  return (
    <div className="space-y-4">
      <FrostedCard className="p-5">
        <h2 className="text-sm font-medium">Identité de la marketplace</h2>
        <p className="text-on-surface-variant mt-1 text-xs">
          Ces informations sont reprises dans l&apos;application mobile.
        </p>
        <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="app_name">
              Nom de l&apos;application
            </label>
            <input
              id="app_name"
              defaultValue="Marketplace Congo"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="currency">
              Devise par défaut
            </label>
            <input
              id="currency"
              defaultValue="XAF (FCFA)"
              className={inputClass}
              readOnly
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="contact_email">
              E-mail de contact
            </label>
            <input
              id="contact_email"
              type="email"
              defaultValue="contact@marketplace.cg"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="terms_url">
              URL des conditions d&apos;utilisation
            </label>
            <input
              id="terms_url"
              type="url"
              defaultValue="https://marketplace.cg/cgu"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button size="sm">Enregistrer</Button>
          </div>
        </form>
      </FrostedCard>
    </div>
  );
}
