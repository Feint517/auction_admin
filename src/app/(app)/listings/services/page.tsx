import Link from "next/link";

import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  listCities,
  listServices,
  listUsers,
} from "@/lib/mock/queries";

import { ListingsTable } from "../listings-table";

export default async function ServicesPage() {
  const [services, cities, users] = await Promise.all([
    listServices(),
    Promise.resolve(listCities()),
    listUsers(),
  ]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Services"
        description="Services proposés par les utilisateurs de la marketplace."
        actions={
          <div className="flex items-center gap-1 rounded-2xl border border-outline-variant p-0.5">
            <Button size="sm" variant="ghost" render={<Link href="/listings" />}>
              Articles
            </Button>
            <Button
              size="sm"
              variant="default"
              render={<Link href="/listings/services" />}
            >
              Services
            </Button>
          </div>
        }
      />
      <ListingsTable
        listings={services}
        cities={cities}
        variant="services"
        users={users.map((u) => ({ id: u.id, fullName: u.fullName }))}
      />
    </div>
  );
}
