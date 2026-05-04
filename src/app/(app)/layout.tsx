import { Sidebar } from "@/components/layout/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { RouteFade } from "@/components/common/route-fade";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh">
      <Sidebar />

      {/* Floating top-right actions — replaces the old topbar */}
      <div className="fixed top-3 right-3 z-30 flex items-center gap-2">
        <ThemeToggle />
        <div
          aria-label="Compte"
          className="bg-surface/75 border-outline-variant/60 text-on-surface grid size-8 place-items-center rounded-full border text-xs font-medium shadow-sm backdrop-blur-xl"
        >
          AD
        </div>
      </div>

      {/* Sidebar is fixed at left-3 + w-16 + 12 breathing right = 88 px (pl-22). */}
      <div className="flex min-w-0 flex-1 flex-col pl-3 md:pl-22">
        <main className="flex-1">
          <RouteFade>
            <div className="mx-auto w-full max-w-screen-2xl px-4 pt-4 pb-6 md:px-6">
              {children}
            </div>
          </RouteFade>
        </main>
      </div>
    </div>
  );
}
