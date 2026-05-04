"use client";

import { Moon, Search, Sun } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Lightweight phone frame that shows the marketplace home screen with the
 * banner being edited rendered in the carousel slot. Two color modes — a
 * "switch" inside the preview lets admins compare both before publishing.
 */
export function DevicePreview({
  imageUrl,
  title,
  ctaLabel,
}: {
  imageUrl: string | null;
  title: string;
  ctaLabel?: string;
}) {
  const [dark, setDark] = useState(false);

  const screenBg = dark ? "#0B1220" : "#F4F7FB";
  const surface = dark ? "#111A2C" : "#FFFFFF";
  const surfaceLow = dark ? "#0F1828" : "#EDF2F8";
  const onSurface = dark ? "#E6EAF2" : "#0F172A";
  const onSurfaceVariant = dark ? "#9AA4BA" : "#5A6677";
  const outline = dark ? "#2E3950" : "#E1E7EF";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <Button
          size="xs"
          variant={!dark ? "default" : "outline"}
          onClick={() => setDark(false)}
        >
          <Sun /> Clair
        </Button>
        <Button
          size="xs"
          variant={dark ? "default" : "outline"}
          onClick={() => setDark(true)}
        >
          <Moon /> Sombre
        </Button>
      </div>

      {/* Phone frame */}
      <div
        className="rounded-[36px] p-2 ring-1 ring-black/10 dark:ring-white/10"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--surface) 60%, white 40%), color-mix(in oklab, var(--surface) 80%, black 5%))",
          width: 340,
        }}
      >
        <div
          className="relative overflow-hidden rounded-[28px]"
          style={{ background: screenBg, height: 660 }}
        >
          {/* Status bar */}
          <div
            className="flex items-center justify-between px-5 pt-3 pb-1.5 text-[10px] font-medium"
            style={{ color: onSurface }}
          >
            <span>9:41</span>
            <span aria-hidden className="flex items-center gap-1">
              <span
                className="inline-block size-1.5 rounded-full"
                style={{ background: onSurface }}
              />
              <span
                className="inline-block size-1.5 rounded-full"
                style={{ background: onSurface }}
              />
              <span
                className="inline-block size-1.5 rounded-full"
                style={{ background: onSurface, opacity: 0.4 }}
              />
            </span>
          </div>

          {/* Top app bar (mobile app) */}
          <div className="px-4 pt-2 pb-3">
            <div className="flex items-center justify-between">
              <p
                className="text-base font-semibold tracking-tight"
                style={{ color: onSurface }}
              >
                Marketplace
              </p>
              <div
                className="size-7 rounded-full"
                style={{ background: surfaceLow, border: `1px solid ${outline}` }}
              />
            </div>
            <div
              className="mt-2 flex h-9 items-center gap-2 rounded-xl px-3"
              style={{ background: surfaceLow, border: `1px solid ${outline}` }}
            >
              <Search className="size-3.5" style={{ color: onSurfaceVariant }} />
              <span className="text-[11px]" style={{ color: onSurfaceVariant }}>
                Rechercher un article…
              </span>
            </div>
          </div>

          {/* Banner carousel — focus area */}
          <div className="px-4">
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ aspectRatio: "16 / 9", background: surfaceLow }}
            >
              {imageUrl ? (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ) : (
                <div
                  className="grid h-full w-full place-items-center text-[11px]"
                  style={{ color: onSurfaceVariant }}
                >
                  Image non chargée
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-3 bottom-2 flex items-end justify-between gap-2">
                <p className="line-clamp-2 text-[12px] font-semibold leading-tight text-white drop-shadow">
                  {title || "Titre de la bannière"}
                </p>
                {ctaLabel ? (
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      background: "var(--brand-primary)",
                      color: "white",
                    }}
                  >
                    {ctaLabel}
                  </span>
                ) : null}
              </div>
            </div>
            {/* Pagination dots */}
            <div className="mt-2 flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="rounded-full"
                  style={{
                    width: i === 0 ? 14 : 5,
                    height: 5,
                    background:
                      i === 0
                        ? "var(--brand-primary)"
                        : onSurfaceVariant,
                    opacity: i === 0 ? 1 : 0.45,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Categories grid */}
          <div className="mt-3 grid grid-cols-4 gap-3 px-4">
            {[
              "Cosmé.",
              "Textile",
              "S. main",
              "Agric.",
            ].map((label) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div
                  className="size-10 rounded-2xl"
                  style={{
                    background: surface,
                    border: `1px solid ${outline}`,
                  }}
                />
                <span
                  className="text-[10px]"
                  style={{ color: onSurfaceVariant }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Featured row */}
          <div className="mt-4 px-4">
            <div className="mb-2 flex items-center justify-between">
              <p
                className="text-[12px] font-semibold"
                style={{ color: onSurface }}
              >
                À la une
              </p>
              <span
                className="text-[10px]"
                style={{ color: onSurfaceVariant }}
              >
                Voir plus
              </span>
            </div>
            <div className="flex gap-2 overflow-x-hidden">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="shrink-0 rounded-xl"
                  style={{
                    width: 96,
                    height: 110,
                    background: surface,
                    border: `1px solid ${outline}`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom nav */}
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 flex h-12 items-center justify-around",
            )}
            style={{
              background: surface,
              borderTop: `1px solid ${outline}`,
            }}
          >
            {["Accueil", "Recherche", "Vendre", "Messages", "Profil"].map(
              (label, i) => (
                <span
                  key={label}
                  className="text-[10px]"
                  style={{
                    color: i === 0 ? "var(--brand-primary)" : onSurfaceVariant,
                  }}
                >
                  {label}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
