export type CategorySlug =
  | "cosmetique"
  | "textile"
  | "secondeMain"
  | "agricole"
  | "autres";

export type AdminRole = "super_admin" | "admin" | "moderator";

export type AdminUser = {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  avatarUrl?: string;
  lastLoginAt?: string;
  createdAt: string;
};

export type UserStatus = "active" | "suspended" | "banned";
export type KycStatus = "none" | "pending" | "verified" | "rejected";

export type User = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  city: string;
  avatarUrl?: string;
  status: UserStatus;
  kycStatus: KycStatus;
  createdAt: string;
  lastLoginAt: string | null;
  /** Pre-computed counts (denormalized in mock) */
  listingsCount: number;
  servicesCount: number;
  reportsCount: number;
};

export type Subcategory = {
  id: string;
  categoryId: string;
  slug: string;
  labelFr: string;
  isActive: boolean;
};

export type Category = {
  id: string;
  slug: CategorySlug;
  labelFr: string;
  iconName: string;
  isActive: boolean;
  sortOrder: number;
  subcategories: Subcategory[];
};

export type ListingType = "item" | "service";
export type ListingStatus = "active" | "expired" | "suspended" | "out_of_stock";
export type ServicePriceType = "hour" | "package" | "negotiable";

export type Listing = {
  id: string;
  type: ListingType;
  title: string;
  description: string;
  priceXaf: number;
  /** Only used for type === "service" */
  servicePriceType?: ServicePriceType;
  serviceAvailability?: string;
  categorySlug: CategorySlug;
  subcategorySlug?: string;
  sellerId: string;
  city: string;
  status: ListingStatus;
  imageUrls: string[];
  viewsCount: number;
  contactsCount: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
};

export type BannerStatus =
  | "draft"
  | "scheduled"
  | "active"
  | "expired"
  | "disabled";

export type BannerTargetType =
  | "none"
  | "category"
  | "listing"
  | "external"
  | "seller";

export type BannerTarget =
  | { type: "none" }
  | { type: "category"; categorySlug: CategorySlug }
  | { type: "listing"; listingId: string }
  | { type: "external"; url: string }
  | { type: "seller"; userId: string };

export type Banner = {
  id: string;
  internalTitle: string;
  imageUrl: string;
  target: BannerTarget;
  startsAt: string;
  endsAt: string;
  /** 1-based slot in the carousel; null = auto */
  position: number | null;
  /** Empty array = visible in all cities */
  cities: string[];
  status: BannerStatus;
  internalNotes?: string;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  /** Aggregated metrics (mock). undefined if not yet measured. */
  impressions?: number;
  clicks?: number;
};

export type ReportTargetType = "user" | "listing" | "service";
export type ReportStatus = "pending" | "resolved" | "rejected";

export type Report = {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  reporterId: string;
  reason: string;
  details?: string;
  status: ReportStatus;
  resolvedById?: string;
  resolvedAt?: string;
  createdAt: string;
};

export type AuditLogEntry = {
  id: string;
  adminId: string;
  action: string;
  entityType: string;
  entityId: string;
  payload?: Record<string, unknown>;
  createdAt: string;
};
