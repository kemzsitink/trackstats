import { GameCard } from "./GameCard";
import { GameCardSkeleton } from "./GameCardSkeleton";

interface TrackCard {
  id: string;
  title: string;
  image: string;
  status: string;
  href: string;
}

interface MainContentProps {
  trackCards: TrackCard[];
  loading: boolean;
  onSelect: () => void;
}

export function MainContent({ trackCards, loading }: MainContentProps) {
  return (
    <div className="flex-1 min-h-0 overflow-auto bg-zinc-950">
      <div className="p-6 space-y-8">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950">
          <div className="pointer-events-none absolute -top-24 -left-10 w-[420px] h-[220px] rounded-full bg-blue-500/10 blur-3xl"/>
          <div className="pointer-events-none absolute -bottom-24 -right-10 w-[420px] h-[220px] rounded-full bg-fuchsia-500/10 blur-3xl"/>
          <div className="relative p-6">
            <h2 className="text-xl font-bold text-white">Track Your Stats</h2>
            <p className="text-sm text-zinc-400">Select the games you want to track below.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => <GameCardSkeleton key={index} />)
          ) : trackCards.length > 0 ? (
            trackCards.map((card, index) => (
              <GameCard
                key={`${card.id}-${index}`}
                id={card.id}
                title={card.title}
                image={card.image}
                href={card.href}
                status={card.status}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <h3 className="text-lg font-semibold text-zinc-300">No Games Found</h3>
              <p className="text-sm text-zinc-500">There are no games available to track at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MainContent;
