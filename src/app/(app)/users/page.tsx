import { PageHeader } from "@/components/layout/page-header";
import { listCities, listUsers } from "@/lib/mock/queries";

import { UsersTable } from "./users-table";

export default async function UsersPage() {
  const [users, cities] = await Promise.all([
    listUsers(),
    Promise.resolve(listCities()),
  ]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Utilisateurs"
        description="Gérez les comptes, modérez et inspectez l'activité des utilisateurs."
      />
      <UsersTable users={users} cities={cities} />
    </div>
  );
}
