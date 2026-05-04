import { ClipboardList, Megaphone, UserPlus, Users } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { TimeseriesChart } from "@/components/dashboard/timeseries-chart";
import { CategoryDonut } from "@/components/dashboard/category-donut";
import { SectionCard } from "@/components/dashboard/section-card";
import { RecentSignups } from "@/components/dashboard/recent-signups";
import { RecentReports } from "@/components/dashboard/recent-reports";
import { ActiveBanners } from "@/components/dashboard/active-banners";
import {
  getActiveBanners,
  getCategoryBreakdown,
  getDashboardKpis,
  getDashboardTimeseries,
  getLatestSignups,
  getRecentlyReportedListings,
} from "@/lib/mock/queries";

export default async function DashboardPage() {
  const [
    kpis,
    timeseries,
    categories,
    latestSignups,
    recentReports,
    activeBanners,
  ] = await Promise.all([
    getDashboardKpis(),
    getDashboardTimeseries(),
    getCategoryBreakdown(),
    getLatestSignups(5),
    getRecentlyReportedListings(5),
    getActiveBanners(4),
  ]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Tableau de bord"
        description="Vue d'ensemble de l'activité de la marketplace."
      />

      {/* KPI strip */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Utilisateurs actifs"
          value={kpis.activeUsers.toLocaleString("fr-FR")}
          delta={kpis.usersDelta}
          tone="primary"
          icon={Users}
        />
        <KpiCard
          label="Annonces actives"
          value={kpis.activeListings.toLocaleString("fr-FR")}
          delta={kpis.listingsDelta}
          tooltip={`${kpis.activeListingsBreakdown.items} articles · ${kpis.activeListingsBreakdown.services} services`}
          hint={`${kpis.activeListingsBreakdown.items} art. · ${kpis.activeListingsBreakdown.services} serv.`}
          tone="success"
          icon={ClipboardList}
        />
        <KpiCard
          label="Inscriptions (7j)"
          value={kpis.newSignups7d.toLocaleString("fr-FR")}
          delta={kpis.signupsDelta}
          tone="warning"
          icon={UserPlus}
        />
        <KpiCard
          label="Bannières actives"
          value={`${kpis.activeBanners} / ${kpis.totalBanners}`}
          hint="dans le carrousel"
          tone="secondary"
          icon={Megaphone}
        />
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <SectionCard
          title="Inscriptions et annonces"
          description="30 derniers jours"
          href="/analytics"
          className="lg:col-span-2"
        >
          <TimeseriesChart data={timeseries} />
        </SectionCard>
        <SectionCard
          title="Annonces par catégorie"
          href="/listings"
          hrefLabel="Voir les annonces"
        >
          <CategoryDonut data={categories} />
        </SectionCard>
      </section>

      {/* Lists row */}
      <section className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <SectionCard
          title="Dernières inscriptions"
          href="/users"
          hrefLabel="Tous les utilisateurs"
        >
          <RecentSignups users={latestSignups} />
        </SectionCard>
        <SectionCard
          title="Annonces signalées"
          description="En attente"
          href="/reports"
        >
          <RecentReports reports={recentReports} />
        </SectionCard>
        <SectionCard
          title="Bannières en cours"
          href="/banners"
          hrefLabel="Toutes les bannières"
        >
          <ActiveBanners banners={activeBanners} />
        </SectionCard>
      </section>
    </div>
  );
}
