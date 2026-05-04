import Image from "next/image";

import { PageHeader } from "@/components/layout/page-header";
import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/common/status-pill";
import { listCategories } from "@/lib/mock/queries";
import { LISTINGS } from "@/lib/mock/seed";
import type { CategorySlug } from "@/types";

/**
 * Map each fixed root category to its icon file in /public/icons/categories/.
 * The 5 PNGs were provided in /assets/icons/categories/ and moved into public/
 * so Next.js can serve them statically.
 */
const CATEGORY_ICONS: Record<CategorySlug, string> = {
  cosmetique: "/icons/categories/cosmetics.png",
  textile: "/icons/categories/clothes.png",
  secondeMain: "/icons/categories/giving.png",
  agricole: "/icons/categories/agriculture.png",
  autres: "/icons/categories/service.png",
};

export default async function CategoriesPage() {
  const categories = await listCategories();

  function listingCount(slug: CategorySlug): number {
    return LISTINGS.filter(
      (l) => l.type === "item" && l.categorySlug === slug,
    ).length;
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Catégories"
        description="Les 5 catégories racines sont fixes, mais leurs libellés et sous-catégories sont modifiables."
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {categories.map((cat) => {
          const iconSrc = CATEGORY_ICONS[cat.slug];
          const count = listingCount(cat.slug);
          return (
            <FrostedCard key={cat.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Image
                    src={iconSrc}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-sm font-medium tracking-tight">
                      {cat.labelFr}
                    </p>
                    <p className="text-on-surface-variant mt-0.5 font-mono text-[11px]">
                      {cat.slug}
                    </p>
                    <p className="text-on-surface-variant mt-1 text-xs">
                      {count} annonce{count > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill tone={cat.isActive ? "success" : "muted"}>
                    {cat.isActive ? "Active" : "Désactivée"}
                  </StatusPill>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </div>
              </div>

              <div className="border-outline-variant/60 mt-4 border-t pt-3">
                <p className="text-on-surface-variant text-[11px] tracking-wide uppercase">
                  Sous-catégories ({cat.subcategories.length})
                </p>
                {cat.subcategories.length === 0 ? (
                  <p className="text-on-surface-variant mt-2 text-xs">
                    Aucune sous-catégorie. Cliquez sur « Ajouter » pour en créer.
                  </p>
                ) : (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {cat.subcategories.map((sub) => (
                      <li
                        key={sub.id}
                        className="bg-surface-container-low border-outline-variant rounded-2xl border px-2 py-1 text-xs"
                      >
                        {sub.labelFr}
                      </li>
                    ))}
                  </ul>
                )}
                <Button variant="ghost" size="xs" className="mt-2">
                  + Ajouter une sous-catégorie
                </Button>
              </div>
            </FrostedCard>
          );
        })}
      </div>
    </div>
  );
}
