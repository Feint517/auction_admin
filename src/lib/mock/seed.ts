import type {
  AdminUser,
  Banner,
  BannerStatus,
  Category,
  Listing,
  ListingStatus,
  Report,
  User,
  UserStatus,
} from "@/types";

/**
 * Deterministic mock data. The seed PRNG (mulberry32) ensures the same numbers
 * every render so dashboards don't flicker. To swap in real data later, replace
 * the export shapes from queries.ts — types are the contract.
 */

/* ---- Deterministic RNG ---- */

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return function () {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = t;
    r = Math.imul(r ^ (r >>> 15), r | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(20260504);
const rand = (min: number, max: number) =>
  Math.floor(rng() * (max - min + 1)) + min;
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];

/* ---- Reference scaffolding ---- */

/** Stable "now" so the dashboard charts don't drift between renders */
export const NOW = new Date("2026-05-04T10:00:00.000Z");

const daysAgo = (n: number) =>
  new Date(NOW.getTime() - n * 86_400_000).toISOString();

const CITIES = [
  "Brazzaville",
  "Pointe-Noire",
  "Dolisie",
  "Nkayi",
  "Ouesso",
  "Owando",
  "Madingou",
  "Impfondo",
] as const;

const FIRST_NAMES = [
  "Aïcha",
  "Amour",
  "Bénédicte",
  "Christian",
  "Diane",
  "Espérance",
  "Florence",
  "Gérard",
  "Honorine",
  "Igor",
  "Joël",
  "Kévin",
  "Lydia",
  "Marius",
  "Nadège",
  "Olivier",
  "Patricia",
  "Quentin",
  "Régine",
  "Sylvain",
  "Thérèse",
  "Ulrich",
  "Valérie",
  "William",
] as const;

const LAST_NAMES = [
  "Mboungou",
  "Nkounkou",
  "Mabiala",
  "Bantsimba",
  "Loubaki",
  "Makaya",
  "Mavoungou",
  "Tchicaya",
  "Bakala",
  "Itoua",
  "Ngolo",
  "Mokoko",
  "Nzaba",
  "Bouanga",
  "Massamba",
] as const;

const REPORT_REASONS = [
  "Contenu inapproprié",
  "Suspicion d'arnaque",
  "Coordonnées incorrectes",
  "Doublon",
  "Produit interdit",
  "Photo trompeuse",
  "Prix anormalement bas",
] as const;

/* ---- Categories (fixed) ---- */

export const CATEGORIES: Category[] = [
  {
    id: "c-cosmetique",
    slug: "cosmetique",
    labelFr: "Cosmétique",
    iconName: "Sparkles",
    isActive: true,
    sortOrder: 1,
    subcategories: [
      {
        id: "sc-cos-1",
        categoryId: "c-cosmetique",
        slug: "soin-visage",
        labelFr: "Soin du visage",
        isActive: true,
      },
      {
        id: "sc-cos-2",
        categoryId: "c-cosmetique",
        slug: "parfum",
        labelFr: "Parfum",
        isActive: true,
      },
      {
        id: "sc-cos-3",
        categoryId: "c-cosmetique",
        slug: "maquillage",
        labelFr: "Maquillage",
        isActive: true,
      },
    ],
  },
  {
    id: "c-textile",
    slug: "textile",
    labelFr: "Textile",
    iconName: "Shirt",
    isActive: true,
    sortOrder: 2,
    subcategories: [
      {
        id: "sc-tex-1",
        categoryId: "c-textile",
        slug: "vetement-femme",
        labelFr: "Vêtement femme",
        isActive: true,
      },
      {
        id: "sc-tex-2",
        categoryId: "c-textile",
        slug: "vetement-homme",
        labelFr: "Vêtement homme",
        isActive: true,
      },
      {
        id: "sc-tex-3",
        categoryId: "c-textile",
        slug: "tissu",
        labelFr: "Tissu (pagne)",
        isActive: true,
      },
    ],
  },
  {
    id: "c-secondeMain",
    slug: "secondeMain",
    labelFr: "Seconde main",
    iconName: "Recycle",
    isActive: true,
    sortOrder: 3,
    subcategories: [
      {
        id: "sc-sm-1",
        categoryId: "c-secondeMain",
        slug: "electromenager",
        labelFr: "Électroménager",
        isActive: true,
      },
      {
        id: "sc-sm-2",
        categoryId: "c-secondeMain",
        slug: "mobilier",
        labelFr: "Mobilier",
        isActive: true,
      },
    ],
  },
  {
    id: "c-agricole",
    slug: "agricole",
    labelFr: "Agricole",
    iconName: "Wheat",
    isActive: true,
    sortOrder: 4,
    subcategories: [
      {
        id: "sc-agri-1",
        categoryId: "c-agricole",
        slug: "produits-frais",
        labelFr: "Produits frais",
        isActive: true,
      },
      {
        id: "sc-agri-2",
        categoryId: "c-agricole",
        slug: "elevage",
        labelFr: "Élevage",
        isActive: true,
      },
    ],
  },
  {
    id: "c-autres",
    slug: "autres",
    labelFr: "Autres",
    iconName: "Boxes",
    isActive: true,
    sortOrder: 5,
    subcategories: [],
  },
];

/* ---- Admin users ---- */

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "a-1",
    email: "fadiprogix@gmail.com",
    fullName: "Fadi Progix",
    role: "super_admin",
    lastLoginAt: daysAgo(0),
    createdAt: daysAgo(180),
  },
  {
    id: "a-2",
    email: "claire@marketplace.cg",
    fullName: "Claire Mboungou",
    role: "admin",
    lastLoginAt: daysAgo(1),
    createdAt: daysAgo(120),
  },
  {
    id: "a-3",
    email: "moderation@marketplace.cg",
    fullName: "Junior Loubaki",
    role: "moderator",
    lastLoginAt: daysAgo(2),
    createdAt: daysAgo(60),
  },
];

/* ---- Users ---- */

const USER_STATUS_DIST: { value: UserStatus; weight: number }[] = [
  { value: "active", weight: 80 },
  { value: "suspended", weight: 15 },
  { value: "banned", weight: 5 },
];

function weighted<T>(dist: { value: T; weight: number }[]): T {
  const total = dist.reduce((sum, d) => sum + d.weight, 0);
  let r = rng() * total;
  for (const d of dist) {
    if (r < d.weight) return d.value;
    r -= d.weight;
  }
  return dist[0].value;
}

export const USERS: User[] = Array.from({ length: 80 }, (_, i) => {
  const first = pick(FIRST_NAMES);
  const last = pick(LAST_NAMES);
  const fullName = `${first} ${last}`;
  const createdDaysAgo = rand(0, 240);
  const status = weighted(USER_STATUS_DIST);
  return {
    id: `u-${i + 1}`,
    fullName,
    phone: `+242 06 ${rand(100, 999)} ${rand(10, 99)} ${rand(10, 99)}`,
    email:
      rng() > 0.4
        ? `${first.toLowerCase().replace(/[^a-z]/g, "")}.${last.toLowerCase()}@mail.cg`
        : null,
    city: pick(CITIES),
    status,
    kycStatus: pick(["none", "none", "none", "pending", "verified"] as const),
    createdAt: daysAgo(createdDaysAgo),
    lastLoginAt: status === "banned" ? null : daysAgo(rand(0, 14)),
    listingsCount: rand(0, 12),
    servicesCount: rand(0, 4),
    reportsCount: rand(0, 3),
  };
});

/* ---- Listings ---- */

const LISTING_STATUS_DIST: { value: ListingStatus; weight: number }[] = [
  { value: "active", weight: 70 },
  { value: "out_of_stock", weight: 10 },
  { value: "suspended", weight: 8 },
  { value: "expired", weight: 12 },
];

const ITEM_TITLES = [
  "Robe pagne wax — taille M",
  "Crème éclaircissante karité",
  "Smartphone Tecno reconditionné",
  "Sac de manioc 25 kg",
  "Chèvre vivante — 8 mois",
  "Lot de chaussures enfants",
  "Parfum Oud bois précieux",
  "Mixeur Moulinex (occasion)",
  "Téléviseur LED 32\" — bon état",
  "Bracelet en perles artisanal",
  "Mèches naturelles brésiliennes",
  "Radio FM solaire",
  "Régime de bananes plantain",
  "Casque audio bluetooth",
  "Salon 3 places en bois rouge",
];

const SERVICE_TITLES = [
  "Coiffure tresses africaines à domicile",
  "Cours particuliers de mathématiques",
  "Plombier disponible 7j/7",
  "Photographie de mariage",
  "Réparation de smartphones",
  "Couture sur mesure (pagne)",
  "Livraison rapide Brazzaville",
  "Maçonnerie et carrelage",
];

export const LISTINGS: Listing[] = Array.from({ length: 120 }, (_, i) => {
  const isService = i % 5 === 0;
  const seller = USERS[i % USERS.length];
  const cat = CATEGORIES[i % CATEGORIES.length];
  const sub = cat.subcategories.length
    ? pick(cat.subcategories)
    : undefined;
  const status = weighted(LISTING_STATUS_DIST);
  const created = rand(0, 60);
  return {
    id: `l-${i + 1}`,
    type: isService ? "service" : "item",
    title: isService ? pick(SERVICE_TITLES) : pick(ITEM_TITLES),
    description:
      "Description fictive pour cette annonce — contenu de démonstration.",
    priceXaf: isService
      ? rand(2_000, 50_000)
      : [1500, 3500, 8000, 15_000, 25_000, 80_000, 150_000][rand(0, 6)],
    servicePriceType: isService
      ? pick(["hour", "package", "negotiable"] as const)
      : undefined,
    serviceAvailability: isService ? "Lun–Sam · 8h–18h" : undefined,
    categorySlug: cat.slug,
    subcategorySlug: sub?.slug,
    sellerId: seller.id,
    city: pick(CITIES),
    status,
    imageUrls: [],
    viewsCount: rand(10, 2400),
    contactsCount: rand(0, 80),
    isFeatured: rng() > 0.85,
    createdAt: daysAgo(created),
    updatedAt: daysAgo(rand(0, Math.max(1, created))),
    expiresAt: daysAgo(-rand(5, 60)),
  };
});

/* ---- Banners ---- */

const BANNER_TITLES = [
  "Soldes Pagne du Mois",
  "Nouveautés Cosmétique",
  "Marché agricole de Pointe-Noire",
  "Spécial Seconde Main",
  "Rentrée — fournitures et tissus",
  "Recyclage Électroménager",
  "Service plomberie 24/7",
  "Coiffure à domicile — promo",
  "Brocante de Brazzaville",
  "Fin d'année — promotions",
];

function bannerStatus(startsAt: Date, endsAt: Date): BannerStatus {
  const now = NOW.getTime();
  if (now < startsAt.getTime()) return "scheduled";
  if (now > endsAt.getTime()) return "expired";
  return "active";
}

export const BANNERS: Banner[] = Array.from({ length: 14 }, (_, i) => {
  const startOffset = rand(-25, 15);
  const duration = rand(7, 30);
  const startsAt = new Date(NOW.getTime() - startOffset * 86_400_000);
  const endsAt = new Date(startsAt.getTime() + duration * 86_400_000);
  let status = bannerStatus(startsAt, endsAt);
  if (i === 0) status = "draft";
  if (i === 1) status = "disabled";

  const target = pick([
    { type: "none" } as const,
    { type: "category", categorySlug: pick(CATEGORIES).slug } as const,
    { type: "external", url: "https://exemple.cg/promo" } as const,
    { type: "seller", userId: USERS[i % USERS.length].id } as const,
  ]);

  return {
    id: `b-${i + 1}`,
    internalTitle: BANNER_TITLES[i % BANNER_TITLES.length],
    imageUrl: `https://picsum.photos/seed/banner${i + 1}/1200/675`,
    target,
    startsAt: startsAt.toISOString(),
    endsAt: endsAt.toISOString(),
    position: status === "active" ? (i % 6) + 1 : null,
    cities: rng() > 0.7 ? [pick(CITIES)] : [],
    status,
    internalNotes: rng() > 0.7 ? "Validé par le marketing." : undefined,
    createdById: ADMIN_USERS[i % ADMIN_USERS.length].id,
    createdAt: daysAgo(rand(20, 90)),
    updatedAt: daysAgo(rand(0, 20)),
    impressions: status === "active" ? rand(1500, 25_000) : undefined,
    clicks: status === "active" ? rand(80, 2400) : undefined,
  };
});

/* ---- Reports ---- */

export const REPORTS: Report[] = Array.from({ length: 22 }, (_, i) => {
  const targetType = pick(["user", "listing", "service"] as const);
  const target =
    targetType === "user"
      ? pick(USERS).id
      : pick(LISTINGS.filter((l) =>
          targetType === "service" ? l.type === "service" : l.type === "item",
        )).id;
  const created = rand(0, 30);
  const status = pick([
    "pending",
    "pending",
    "pending",
    "resolved",
    "rejected",
  ] as const);
  return {
    id: `r-${i + 1}`,
    targetType,
    targetId: target,
    reporterId: pick(USERS).id,
    reason: pick(REPORT_REASONS),
    status,
    resolvedById: status !== "pending" ? ADMIN_USERS[1].id : undefined,
    resolvedAt:
      status !== "pending" ? daysAgo(Math.max(0, created - 1)) : undefined,
    createdAt: daysAgo(created),
  };
});
