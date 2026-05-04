import { RouteFade } from "@/components/common/route-fade";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <RouteFade>
        <div className="w-full max-w-sm">{children}</div>
      </RouteFade>
    </div>
  );
}
