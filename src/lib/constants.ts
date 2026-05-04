import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  Megaphone,
  Tag,
  Users,
  Wrench,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export type NavIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type NavItem = {
  label: string;
  href: string;
  icon: NavIcon;
  /** Match also when pathname starts with this prefix (e.g. /users/123) */
  match?: string;
};

export type NavSection = {
  heading?: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    items: [
      {
        label: "Tableau de bord",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    heading: "Modération",
    items: [
      { label: "Utilisateurs", href: "/users", icon: Users, match: "/users" },
      {
        label: "Annonces",
        href: "/listings",
        icon: ClipboardList,
        match: "/listings",
      },
      {
        label: "Services",
        href: "/listings/services",
        icon: Wrench,
        match: "/listings/services",
      },
    ],
  },
  {
    heading: "Marketing",
    items: [
      {
        label: "Bannières",
        href: "/banners",
        icon: Megaphone,
        match: "/banners",
      },
      { label: "Catégories", href: "/categories", icon: Tag, match: "/categories" },
    ],
  },
  {
    heading: "Données",
    items: [
      {
        label: "Statistiques",
        href: "/analytics",
        icon: BarChart3,
        match: "/analytics",
      },
    ],
  },
];

/* Category labels (FR) */
export const CATEGORY_LABELS: Record<string, string> = {
  cosmetique: "Cosmétique",
  textile: "Textile",
  secondeMain: "Seconde main",
  agricole: "Agricole",
  autres: "Autres",
};

/* Generic status labels (FR) */
export const LISTING_STATUS_LABELS: Record<string, string> = {
  active: "Active",
  expired: "Expirée",
  suspended: "Suspendue",
  out_of_stock: "Épuisée",
};

export const USER_STATUS_LABELS: Record<string, string> = {
  active: "Actif",
  suspended: "Suspendu",
  banned: "Banni",
};

export const BANNER_STATUS_LABELS: Record<string, string> = {
  draft: "Brouillon",
  scheduled: "Programmée",
  active: "Active",
  expired: "Expirée",
  disabled: "Désactivée",
};

export const REPORT_STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  resolved: "Traité",
  rejected: "Rejeté",
};
