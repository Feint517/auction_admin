import { PageHeader } from "@/components/layout/page-header";
import { listReports } from "@/lib/mock/queries";
import { LISTINGS, USERS } from "@/lib/mock/seed";

import { ReportsTabs } from "./reports-tabs";

export default async function ReportsPage() {
  const reports = await listReports();

  function enrich(targetType: "listing" | "service" | "user") {
    return reports
      .filter((r) => r.targetType === targetType)
      .map((r) => {
        const reporter = USERS.find((u) => u.id === r.reporterId);
        if (targetType === "user") {
          const user = USERS.find((u) => u.id === r.targetId);
          return { report: r, reporter, user };
        }
        const listing = LISTINGS.find((l) => l.id === r.targetId);
        return { report: r, reporter, listing };
      });
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Signalements"
        description="Examinez et résolvez les signalements en attente sur les annonces, services et utilisateurs."
      />
      <ReportsTabs
        listingsReports={enrich("listing")}
        usersReports={enrich("user")}
        servicesReports={enrich("service")}
      />
    </div>
  );
}
