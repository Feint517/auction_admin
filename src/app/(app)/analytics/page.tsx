import { PageHeader } from "@/components/layout/page-header";
import { FrostedCard } from "@/components/common/frosted-card";
import { TimeseriesChart } from "@/components/dashboard/timeseries-chart";
import { CategoryDonut } from "@/components/dashboard/category-donut";
import { CitiesBar } from "@/components/dashboard/cities-bar";
import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import {
  getCategoryBreakdown,
  getDashboardTimeseries,
  getTopCities,
  listBanners,
} from "@/lib/mock/queries";

export default async function AnalyticsPage() {
  const [series, categories, cities, banners] = await Promise.all([
    getDashboardTimeseries(),
    getCategoryBreakdown(),
    getTopCities(8),
    listBanners(),
  ]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Statistiques"
        description="Analyse détaillée de l'activité par utilisateur, annonce, catégorie, géographie et bannière."
        actions={
          <select
            className="h-8 rounded-full border border-outline-variant bg-surface px-3 text-xs outline-none"
            aria-label="Plage de dates"
            defaultValue="30"
          >
            <option value="7">7 derniers jours</option>
            <option value="30">30 derniers jours</option>
            <option value="90">90 derniers jours</option>
            <option value="custom">Personnalisé</option>
          </select>
        }
      />

      <Section
        title="Croissance utilisateurs et annonces"
        description="Inscriptions et nouvelles annonces par jour."
      >
        <TimeseriesChart data={series} />
      </Section>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <Section
          title="Répartition par catégorie"
          description="Annonces actives, services inclus."
        >
          <CategoryDonut data={categories} />
        </Section>
        <Section
          title="Géographie"
          description="Annonces actives par ville (top 8)."
        >
          <CitiesBar data={cities} />
        </Section>
      </div>

      <Section
        title="Bannières — comparatif CTR"
        description="Performance comparative des bannières actives."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-on-surface-variant text-[11px] tracking-wide uppercase">
              <tr className="border-outline-variant border-b">
                <th className="py-2 pr-3 text-left font-medium">Titre</th>
                <th className="py-2 px-3 text-right font-medium">Impressions</th>
                <th className="py-2 px-3 text-right font-medium">Clics</th>
                <th className="py-2 px-3 text-right font-medium">CTR</th>
                <th className="py-2 pl-3 text-left font-medium">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-outline-variant/60 divide-y">
              {banners
                .filter((b) => b.impressions !== undefined)
                .map((b) => {
                  const ctr =
                    b.impressions && b.clicks
                      ? ((b.clicks / b.impressions) * 100)
                          .toFixed(1)
                          .replace(".", ",")
                      : "—";
                  return (
                    <tr key={b.id}>
                      <td className="py-2 pr-3 text-sm">{b.internalTitle}</td>
                      <td className="py-2 px-3 text-right tabular-nums text-xs">
                        {b.impressions?.toLocaleString("fr-FR") ?? "—"}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-xs">
                        {b.clicks?.toLocaleString("fr-FR") ?? "—"}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-xs">
                        {ctr === "—" ? "—" : `${ctr} %`}
                      </td>
                      <td className="py-2 pl-3">
                        <StatusPill tone={bannerStatusTone(b.status)} withDot>
                          {BANNER_STATUS_LABELS[b.status]}
                        </StatusPill>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <FrostedCard className="p-5">
      <div className="mb-3">
        <h2 className="text-sm font-medium tracking-tight">{title}</h2>
        {description ? (
          <p className="text-on-surface-variant mt-0.5 text-xs">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </FrostedCard>
  );
}
