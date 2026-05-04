"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { DevicePreview } from "@/components/banners/device-preview";
import type { Banner, BannerTarget, CategorySlug } from "@/types";

const inputClass =
  "h-9 w-full rounded-full border border-outline-variant bg-surface px-3.5 text-sm outline-none transition-colors placeholder:text-on-surface-variant focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";

const selectClass =
  "h-9 w-full rounded-full border border-outline-variant bg-surface px-3.5 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";

const textareaClass =
  "min-h-20 w-full rounded-2xl border border-outline-variant bg-surface px-3.5 py-2 text-sm outline-none transition-colors placeholder:text-on-surface-variant focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/30";

const labelClass = "text-on-surface-variant text-[11px] tracking-wide uppercase";

const CITIES_OPTIONS = [
  "Brazzaville",
  "Pointe-Noire",
  "Dolisie",
  "Nkayi",
  "Ouesso",
  "Owando",
  "Madingou",
  "Impfondo",
];

export type BannerFormInput = Partial<Banner> & {
  id?: string;
};

type FormState = {
  internalTitle: string;
  imageUrl: string;
  targetType: BannerTarget["type"];
  targetCategory: CategorySlug | "";
  targetListingId: string;
  targetExternalUrl: string;
  targetSellerId: string;
  startsAt: string;
  endsAt: string;
  position: string;
  cities: string[];
  status: string;
  internalNotes: string;
};

function toLocalInput(iso: string | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 16);
}

export function BannerForm({
  initial,
  mode,
}: {
  initial?: BannerFormInput;
  mode: "create" | "edit";
}) {
  const router = useRouter();

  const defaultStart = useMemo(() => new Date(), []);
  const defaultEnd = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d;
  }, []);

  const [form, setForm] = useState<FormState>(() => ({
    internalTitle: initial?.internalTitle ?? "",
    imageUrl: initial?.imageUrl ?? "",
    targetType: initial?.target?.type ?? "none",
    targetCategory:
      initial?.target?.type === "category" ? initial.target.categorySlug : "",
    targetListingId:
      initial?.target?.type === "listing" ? initial.target.listingId : "",
    targetExternalUrl:
      initial?.target?.type === "external" ? initial.target.url : "",
    targetSellerId:
      initial?.target?.type === "seller" ? initial.target.userId : "",
    startsAt: toLocalInput(initial?.startsAt) || toLocalInput(defaultStart.toISOString()),
    endsAt: toLocalInput(initial?.endsAt) || toLocalInput(defaultEnd.toISOString()),
    position: initial?.position ? String(initial.position) : "",
    cities: initial?.cities ?? [],
    status: initial?.status ?? "scheduled",
    internalNotes: initial?.internalNotes ?? "",
  }));

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const ctaLabel =
    form.targetType === "category"
      ? "Voir la catégorie"
      : form.targetType === "listing"
        ? "Voir l'annonce"
        : form.targetType === "external"
          ? "Découvrir"
          : form.targetType === "seller"
            ? "Voir le vendeur"
            : undefined;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Banner submitted (mock):", form);
    router.push("/banners");
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Form (left, ~3/5) */}
      <div className="space-y-4 lg:col-span-3">
        <FrostedCard className="space-y-4 p-5">
          <h2 className="text-sm font-medium">Informations</h2>

          <div>
            <label className={labelClass} htmlFor="internalTitle">
              Titre interne *
            </label>
            <input
              id="internalTitle"
              required
              className={inputClass}
              placeholder="Ex. Soldes Pagne du Mois"
              value={form.internalTitle}
              onChange={(e) => update("internalTitle", e.target.value)}
            />
            <p className="text-on-surface-variant mt-1 text-[11px]">
              Visible uniquement par les administrateurs.
            </p>
          </div>

          <div>
            <label className={labelClass} htmlFor="imageUrl">
              Image (URL)
            </label>
            <input
              id="imageUrl"
              className={inputClass}
              placeholder="https://… (1200×675 minimum, ratio 16:9, jpg/png/webp, ≤2 Mo)"
              value={form.imageUrl}
              onChange={(e) => update("imageUrl", e.target.value)}
            />
            <p className="text-on-surface-variant mt-1 text-[11px]">
              Mock — l&apos;upload sera branché à Supabase Storage plus tard.
            </p>
          </div>

          <div>
            <label className={labelClass}>Type de cible (CTA)</label>
            <select
              className={selectClass}
              value={form.targetType}
              onChange={(e) =>
                update("targetType", e.target.value as BannerTarget["type"])
              }
            >
              <option value="none">Aucune action</option>
              <option value="category">Catégorie</option>
              <option value="listing">Annonce spécifique</option>
              <option value="external">Lien externe</option>
              <option value="seller">Vendeur</option>
            </select>

            {form.targetType === "category" ? (
              <select
                className={selectClass + " mt-2"}
                value={form.targetCategory}
                onChange={(e) =>
                  update(
                    "targetCategory",
                    e.target.value as CategorySlug | "",
                  )
                }
              >
                <option value="">Sélectionner une catégorie…</option>
                <option value="cosmetique">Cosmétique</option>
                <option value="textile">Textile</option>
                <option value="secondeMain">Seconde main</option>
                <option value="agricole">Agricole</option>
                <option value="autres">Autres</option>
              </select>
            ) : null}

            {form.targetType === "listing" ? (
              <input
                className={inputClass + " mt-2"}
                placeholder="Identifiant ou recherche d'annonce…"
                value={form.targetListingId}
                onChange={(e) => update("targetListingId", e.target.value)}
              />
            ) : null}

            {form.targetType === "external" ? (
              <input
                type="url"
                className={inputClass + " mt-2"}
                placeholder="https://exemple.cg/promo"
                pattern="https://.+"
                value={form.targetExternalUrl}
                onChange={(e) => update("targetExternalUrl", e.target.value)}
              />
            ) : null}

            {form.targetType === "seller" ? (
              <input
                className={inputClass + " mt-2"}
                placeholder="Identifiant utilisateur ou recherche…"
                value={form.targetSellerId}
                onChange={(e) => update("targetSellerId", e.target.value)}
              />
            ) : null}
          </div>
        </FrostedCard>

        <FrostedCard className="space-y-4 p-5">
          <h2 className="text-sm font-medium">Programmation</h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="startsAt">
                Date de début
              </label>
              <input
                id="startsAt"
                type="datetime-local"
                className={inputClass}
                value={form.startsAt}
                onChange={(e) => update("startsAt", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="endsAt">
                Date de fin
              </label>
              <input
                id="endsAt"
                type="datetime-local"
                className={inputClass}
                value={form.endsAt}
                onChange={(e) => update("endsAt", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="position">
                Position dans le carrousel
              </label>
              <input
                id="position"
                type="number"
                min={1}
                max={10}
                placeholder="auto"
                className={inputClass}
                value={form.position}
                onChange={(e) => update("position", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="status">
                Statut
              </label>
              <select
                id="status"
                className={selectClass}
                value={form.status}
                onChange={(e) => update("status", e.target.value)}
              >
                <option value="draft">Brouillon</option>
                <option value="scheduled">Programmée</option>
                <option value="active">Active</option>
                <option value="disabled">Désactivée</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Visibilité par ville</label>
            <div className="border-outline-variant bg-surface mt-1 flex flex-wrap gap-1.5 rounded-2xl border p-2">
              {CITIES_OPTIONS.map((c) => {
                const checked = form.cities.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      update(
                        "cities",
                        checked
                          ? form.cities.filter((x) => x !== c)
                          : [...form.cities, c],
                      );
                    }}
                    className={
                      "rounded-full border px-2 py-0.5 text-xs transition-colors " +
                      (checked
                        ? "bg-brand-primary/10 text-brand-primary border-brand-primary/30"
                        : "border-outline-variant hover:bg-surface-container-low")
                    }
                  >
                    {c}
                  </button>
                );
              })}
            </div>
            <p className="text-on-surface-variant mt-1 text-[11px]">
              Aucune ville sélectionnée = visible partout.
            </p>
          </div>

          <div>
            <label className={labelClass} htmlFor="internalNotes">
              Notes internes
            </label>
            <textarea
              id="internalNotes"
              className={textareaClass}
              placeholder="Validée par marketing, etc."
              value={form.internalNotes}
              onChange={(e) => update("internalNotes", e.target.value)}
            />
          </div>
        </FrostedCard>

        <div className="flex items-center justify-between">
          {mode === "edit" && initial?.id ? (
            <ConfirmDialog
              trigger={
                <Button type="button" variant="destructive" size="sm">
                  Supprimer la bannière
                </Button>
              }
              title="Supprimer cette bannière ?"
              description="Action irréversible."
              destructive
              onConfirm={async () => {

              }}
            />
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              render={<Link href="/banners" />}
            >
              Annuler
            </Button>
            <Button type="submit" size="sm">
              {mode === "create" ? "Créer la bannière" : "Enregistrer"}
            </Button>
          </div>
        </div>
      </div>

      {/* Live preview (right, ~2/5) */}
      <div className="lg:col-span-2">
        <div className="lg:sticky lg:top-20">
          <p className="text-on-surface-variant mb-2 text-[11px] tracking-wide uppercase">
            Aperçu en temps réel
          </p>
          <DevicePreview
            imageUrl={form.imageUrl || null}
            title={form.internalTitle}
            ctaLabel={ctaLabel}
          />
        </div>
      </div>
    </form>
  );
}
