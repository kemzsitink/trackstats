import { notFound } from "next/navigation";
import React, { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// NOTE: React.lazy is for client-side only.
// For Server Components, we use await import().
const gameComponentMap = {
  "blox-fruits": () => import("@/components/trackstats/blox-fruits/BloxFruits"),
  "grow-a-garden": () => import("@/components/trackstats/GrowAGarden"),
  // Thêm các game khác ở đây
};

type GameSlug = keyof typeof gameComponentMap;

export async function generateStaticParams() {
  return Object.keys(gameComponentMap).map((game) => ({
    game,
  }));
}

// Component trang chính - giờ là async
export default async function TrackStatsGamePage({ params }: { params: { game: string } }) {
  // The error "params is a Promise" is unusual. Let's try to resolve it as the error suggests.
  // Although typically params are not promises, we will handle it as such.
  const resolvedParams = await Promise.resolve(params);
  const game = resolvedParams.game;

  if (!(game in gameComponentMap)) {
    notFound();
  }

  // Sử dụng await import() cho Server Components
  const { default: GameComponent } = await gameComponentMap[game as GameSlug]();

  return (
    <Suspense fallback={<DashboardLoadingSkeleton />}>
      <GameComponent />
    </Suspense>
  );
}

// Skeleton component cho trạng thái loading
function DashboardLoadingSkeleton() {
  return (
    <div className="p-6 space-y-8">
      <Skeleton className="h-24 w-full" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      </div>
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}
