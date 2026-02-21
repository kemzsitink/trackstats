"use client";

import { useEffect, useMemo, useState } from "react";
import { useToast } from "@/components/ui/toast";
import SummaryCard from "./SummaryCard";
import PlayerCard from "./PlayerCard";
import BloxFruitsSummaryDetails from "./BloxFruitsSummaryDetails";
import PlayerItemDetails from "./PlayerItemDetails"; // Import the new component
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"; // Import shadcn/ui dialog components
import { User, BarChart, Zap, GitBranch, ChevronsRight, Anchor, Shield, Gem, Swords, Axe, Cherry, MoreHorizontal } from "lucide-react";

export interface PlayerData {
  player: string;
  level: number;
  race: string;
  beli: number;
  fragments: number;
  devil_fruit: string;
  v4_status: string;
  melee: string;
  awakened: number;
  pull_lever: string;
  guns: string;
  swords: string;
  materials: string;
  accessories: string;
  timestamp: number;
  [key: string]: any;
}

interface DashboardData {
  summaryStatistics: { title: string; value: string }[];
}

interface BloxFruitsDashboardProps {
  dashboardData: DashboardData | null;
  players: PlayerData[];
  loading: boolean;
}

const headers = [
  { name: "Account", icon: User },
  { name: "Details", icon: BarChart },
  { name: "Race", icon: GitBranch },
  { name: "Melee", icon: Zap },
  { name: "A.Skills", icon: ChevronsRight },
  { name: "Pull Lever", icon: Anchor },
  { name: "Devil Fruit", icon: Cherry },
  { name: "Guns", icon: Shield },
  { name: "Swords", icon: Swords },
  { name: "Materials", icon: Gem },
  { name: "Accessories", icon: Axe },
];

export default function BloxFruitsDashboard({ dashboardData, players, loading }: BloxFruitsDashboardProps) {
  const [search, setSearch] = useState("");
  const [selectedPlayers, setSelectedPlayers] = useState<Set<string>>(new Set());
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [playerForDetails, setPlayerForDetails] = useState<PlayerData | undefined>(undefined);

  const filteredPlayers = useMemo(() => {
    if (!players) return [];
    return players.filter(p => {
        const s = search.toLowerCase();
        if (!s) return true;
        return p.player.toLowerCase().includes(s) || 
               p.devil_fruit.toLowerCase().includes(s) ||
               p.race.toLowerCase().includes(s);
    });
  }, [players, search]);

  const handleSelectPlayer = (playerId: string) => {
    setSelectedPlayers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(playerId)) {
        newSet.delete(playerId);
      }
      else {
        newSet.add(playerId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedPlayers.size === filteredPlayers.length) {
      setSelectedPlayers(new Set());
    } else {
      setSelectedPlayers(new Set(filteredPlayers.map(p => p.player)));
    }
  };

  const handleShowPlayerDetails = (player: PlayerData) => {
    setPlayerForDetails(player);
    setShowDetailsDialog(true);
  };

  if (loading) {
    return (
      <div className={`flex-1 min-h-0 overflow-auto bg-zinc-950`}>
        <div className="p-6 md:p-8 min-h-[70vh] grid place-items-center">
          <div className={`mx-auto w-full max-w-xl md:max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 text-center p-10 md:p-12`}>
            <div className="mx-auto mb-4 w-12 h-12 rounded-full border border-blue-500/40 text-blue-400 flex items-center justify-center text-xl">...</div>
            <h2 className="text-2xl md:text-3xl font-semibold text-zinc-100">Loading Dashboard...</h2>
            <p className="mt-3 text-base md:text-lg text-zinc-300">Please wait while we fetch the latest data.</p>
          </div>
        </div>
      </div>
    );
  }

  // Determine which player's data to show in the summary details
  const playerForSummary = filteredPlayers.length > 0 ? filteredPlayers[0] : undefined;

  return (
    <div className={`flex-1 min-h-0 overflow-auto bg-zinc-950`}>
      <div className="p-4 space-y-6">
        {/* Summary Statistics */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <span className="text-blue-500">/</span>
              <span>Summary Statistics</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {dashboardData?.summaryStatistics.map((stat, i) => {
              if (stat.title === "Online/Accounts") {
                const [online, total] = stat.value.split(' / ');
                return (
                  <SummaryCard
                    key={i}
                    title={
                      <>
                        <span className="text-green-400">Online</span>/Accounts
                      </>
                    }
                  >
                    <span className="text-green-400">{online}</span> / <span>{total}</span>
                  </SummaryCard>
                );
              } else if (stat.title === "Bounty & Honor") {
                return (
                  <SummaryCard
                    key={i}
                    title={
                      <>
                        <span className="text-red-400">Bounty</span> & <span className="text-blue-400">Honor</span>
                      </>
                    }
                  >
                    {stat.value}
                  </SummaryCard>
                );
              }
              return (
                <SummaryCard key={i} title={stat.title}>
                  {stat.value}
                </SummaryCard>
              );
            })}
          </div>
          {playerForSummary && <BloxFruitsSummaryDetails player={playerForSummary} />}
        </section>

        {/* Filter Bar & Table */}
        <section className="space-y-3">
          <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 w-full lg:w-1/2">
              <div className="flex items-center gap-2 px-3 h-9 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 flex-1">
                <span className="text-zinc-500">🔎</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by player, fruit, race..."
                  className="bg-transparent outline-none flex-1 placeholder:text-zinc-600"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 overflow-hidden bg-zinc-900">
            {/* Custom Header */}
            <div className="grid grid-cols-[auto_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_auto] items-center gap-x-4 px-2 border-b border-zinc-800 text-xs font-semibold text-zinc-400 h-10">
              <div className="px-2">
                <button onClick={handleSelectAll} className={`w-4 h-4 rounded-full border-2 ${selectedPlayers.size === filteredPlayers.length && filteredPlayers.length > 0 ? 'bg-blue-500 border-blue-400' : 'border-zinc-600 hover:border-zinc-400'} transition-colors`}></button>
              </div>
              {headers.map(h => (
                <div key={h.name} className="flex items-center gap-2">
                  <h.icon size={14} />
                  <span>{h.name}</span>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <MoreHorizontal size={14} />
              </div>
            </div>

            {/* Player Cards */}
            <div>
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map(player => (
                  <PlayerCard
                    key={player.player}
                    player={player}
                    isSelected={selectedPlayers.has(player.player)}
                    onSelect={() => handleSelectPlayer(player.player)}
                    onMoreClick={handleShowPlayerDetails} // Pass the handler to PlayerCard
                  />
                ))
              ) : (
                <div className="text-center py-10 text-zinc-500">No players data available.</div>
              )}
            </div>
             <div className="p-2 text-center text-zinc-500 text-xs border-t border-zinc-800">
              Showing {filteredPlayers.length} of {players.length} accounts. {selectedPlayers.size} selected.
            </div>
          </div>
        </section>
      </div>

      {/* Player Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="sm:max-w-[425px] bg-zinc-900 text-zinc-100 border-zinc-700">
          <DialogHeader>
            <DialogTitle>Chi tiết người chơi: {playerForDetails?.player}</DialogTitle>
            <DialogDescription>
              Thông tin chi tiết về các vật phẩm của {playerForDetails?.player}.
            </DialogDescription>
          </DialogHeader>
          {playerForDetails && <PlayerItemDetails player={playerForDetails} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
