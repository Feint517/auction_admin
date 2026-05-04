import type {
  AuditLogEntry,
  Banner,
  CategorySlug,
  Listing,
  Report,
  User,
} from "@/types";

import {
  ADMIN_USERS,
  BANNERS,
  CATEGORIES,
  LISTINGS,
  NOW,
  REPORTS,
  USERS,
} from "./seed";

/**
 * Mock async query layer. All functions are async so call sites can be
 * swapped to Supabase later without changing the page code.
 */

/* ---------------- Dashboard ---------------- */

export async function getDashboardKpis() {
  const activeUsers = USERS.filter((u) => u.status === "active").length;
  const activeListings = LISTINGS.filter((l) => l.status === "active");
  const items = activeListings.filter((l) => l.type === "item").length;
  const services = activeListings.filter((l) => l.type === "service").length;

  const sevenDaysAgo = NOW.getTime() - 7 * 86_400_000;
  const fourteenDaysAgo = NOW.getTime() - 14 * 86_400_000;

  const newSignups7d = USERS.filter(
    (u) => new Date(u.createdAt).getTime() >= sevenDaysAgo,
  ).length;
  const newSignupsPrev7d = USERS.filter((u) => {
    const t = new Date(u.createdAt).getTime();
    return t >= fourteenDaysAgo && t < sevenDaysAgo;
  }).length;
  const signupsDelta =
    newSignupsPrev7d === 0
      ? 0
      : ((newSignups7d - newSignupsPrev7d) / newSignupsPrev7d) * 100;

  const usersDelta = 4.2;
  const listingsDelta = 1.1;

  const activeBanners = BANNERS.filter((b) => b.status === "active").length;

  return {
    activeUsers,
    usersDelta,
    activeListings: activeListings.length,
    activeListingsBreakdown: { items, services },
    listingsDelta,
    newSignups7d,
    signupsDelta,
    activeBanners,
    totalBanners: BANNERS.length,
  };
}

export async function getDashboardTimeseries() {
  const days = 30;
  const series: { date: string; signups: number; listings: number }[] = [];
  for (let d = days - 1; d >= 0; d--) {
    const dayStart = new Date(NOW.getTime() - d * 86_400_000);
    dayStart.setUTCHours(0, 0, 0, 0);
    const dayEnd = dayStart.getTime() + 86_400_000;

    const signups = USERS.filter((u) => {
      const t = new Date(u.createdAt).getTime();
      return t >= dayStart.getTime() && t < dayEnd;
    }).length;
    const listings = LISTINGS.filter((l) => {
      const t = new Date(l.createdAt).getTime();
      return t >= dayStart.getTime() && t < dayEnd;
    }).length;

    series.push({ date: dayStart.toISOString(), signups, listings });
  }
  return series;
}

export async function getCategoryBreakdown() {
  const slices = CATEGORIES.map((c) => ({
    key: c.slug as string,
    label: c.labelFr,
    value: LISTINGS.filter((l) => l.type === "item" && l.categorySlug === c.slug)
      .length,
  }));
  slices.push({
    key: "services",
    label: "Services",
    value: LISTINGS.filter((l) => l.type === "service").length,
  });
  return slices;
}

export async function getTopCities(limit = 5) {
  const counts = new Map<string, number>();
  for (const l of LISTINGS) {
    if (l.status !== "active") continue;
    counts.set(l.city, (counts.get(l.city) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([city, value]) => ({ city, value }));
}

export async function getLatestSignups(limit = 5) {
  return [...USERS]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, limit);
}

export async function getRecentlyReportedListings(limit = 5) {
  const recent = REPORTS.filter(
    (r) => r.targetType === "listing" && r.status === "pending",
  )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, limit);

  return recent
    .map((r) => {
      const listing = LISTINGS.find((l) => l.id === r.targetId);
      const reporter = USERS.find((u) => u.id === r.reporterId);
      if (!listing) return null;
      return { report: r, listing, reporter };
    })
    .filter(<T>(x: T | null): x is T => x !== null);
}

export async function getActiveBanners(limit = 4) {
  return BANNERS.filter((b) => b.status === "active")
    .sort((a, b) => (a.position ?? 99) - (b.position ?? 99))
    .slice(0, limit);
}

/* ---------------- Users ---------------- */

export async function listUsers(): Promise<User[]> {
  return USERS;
}

export async function getUserById(id: string) {
  return USERS.find((u) => u.id === id) ?? null;
}

export async function getUserListings(userId: string) {
  return LISTINGS.filter((l) => l.sellerId === userId && l.type === "item");
}

export async function getUserServices(userId: string) {
  return LISTINGS.filter((l) => l.sellerId === userId && l.type === "service");
}

export async function getUserReports(userId: string) {
  const directReports = REPORTS.filter(
    (r) => r.targetType === "user" && r.targetId === userId,
  );
  // Reports against this user's listings
  const listingIds = LISTINGS.filter((l) => l.sellerId === userId).map(
    (l) => l.id,
  );
  const listingReports = REPORTS.filter(
    (r) =>
      (r.targetType === "listing" || r.targetType === "service") &&
      listingIds.includes(r.targetId),
  );
  return [...directReports, ...listingReports].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/* ---------------- Listings ---------------- */

export async function listItems(): Promise<Listing[]> {
  return LISTINGS.filter((l) => l.type === "item");
}

export async function listServices(): Promise<Listing[]> {
  return LISTINGS.filter((l) => l.type === "service");
}

export async function getListingById(id: string) {
  return LISTINGS.find((l) => l.id === id) ?? null;
}

export async function getListingReports(listingId: string) {
  return REPORTS.filter(
    (r) =>
      (r.targetType === "listing" || r.targetType === "service") &&
      r.targetId === listingId,
  ).sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/* ---------------- Categories ---------------- */

export async function listCategories() {
  return CATEGORIES;
}

/* ---------------- Banners ---------------- */

export async function listBanners(): Promise<Banner[]> {
  return [...BANNERS].sort((a, b) => (a.position ?? 99) - (b.position ?? 99));
}

export async function getBannerById(id: string) {
  return BANNERS.find((b) => b.id === id) ?? null;
}

/* ---------------- Reports ---------------- */

export async function listReports(): Promise<Report[]> {
  return [...REPORTS].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getReportById(id: string) {
  return REPORTS.find((r) => r.id === id) ?? null;
}

/* ---------------- Admins ---------------- */

export async function listAdmins() {
  return ADMIN_USERS;
}

export async function getAdminById(id: string) {
  return ADMIN_USERS.find((a) => a.id === id) ?? null;
}

/* ---------------- Audit log ---------------- */

const SAMPLE_AUDIT: AuditLogEntry[] = [
  {
    id: "audit-1",
    adminId: ADMIN_USERS[0].id,
    action: "banner.create",
    entityType: "banner",
    entityId: BANNERS[0].id,
    payload: { internalTitle: BANNERS[0].internalTitle },
    createdAt: new Date(NOW.getTime() - 1 * 86_400_000).toISOString(),
  },
  {
    id: "audit-2",
    adminId: ADMIN_USERS[1].id,
    action: "user.suspend",
    entityType: "user",
    entityId: USERS[3].id,
    payload: { reason: "Photos inappropriées" },
    createdAt: new Date(NOW.getTime() - 1 * 86_400_000 - 3_600_000).toISOString(),
  },
  {
    id: "audit-3",
    adminId: ADMIN_USERS[2].id,
    action: "report.resolve",
    entityType: "report",
    entityId: REPORTS[0].id,
    createdAt: new Date(NOW.getTime() - 2 * 86_400_000).toISOString(),
  },
  {
    id: "audit-4",
    adminId: ADMIN_USERS[1].id,
    action: "listing.feature",
    entityType: "listing",
    entityId: LISTINGS[0].id,
    payload: { feature: true },
    createdAt: new Date(NOW.getTime() - 2 * 86_400_000 - 7_200_000).toISOString(),
  },
  {
    id: "audit-5",
    adminId: ADMIN_USERS[0].id,
    action: "banner.update",
    entityType: "banner",
    entityId: BANNERS[1].id,
    payload: { position: 2 },
    createdAt: new Date(NOW.getTime() - 4 * 86_400_000).toISOString(),
  },
];

export async function listAuditLog() {
  return SAMPLE_AUDIT;
}

/* ---------------- Search helpers ---------------- */

export async function searchListings(q: string, limit = 10): Promise<Listing[]> {
  const term = q.trim().toLowerCase();
  if (!term) return [];
  return LISTINGS.filter(
    (l) =>
      l.title.toLowerCase().includes(term) ||
      l.description.toLowerCase().includes(term),
  ).slice(0, limit);
}

export async function searchUsers(q: string, limit = 10): Promise<User[]> {
  const term = q.trim().toLowerCase();
  if (!term) return [];
  return USERS.filter(
    (u) =>
      u.fullName.toLowerCase().includes(term) ||
      u.phone.includes(term) ||
      (u.email?.toLowerCase().includes(term) ?? false),
  ).slice(0, limit);
}

/* ---------------- City helpers ---------------- */

export function listCities(): string[] {
  const set = new Set<string>();
  USERS.forEach((u) => set.add(u.city));
  LISTINGS.forEach((l) => set.add(l.city));
  return Array.from(set).sort();
}

/* ---------------- Helpers used in components ---------------- */

export function categoryLabel(slug: CategorySlug): string {
  return CATEGORIES.find((c) => c.slug === slug)?.labelFr ?? slug;
}
