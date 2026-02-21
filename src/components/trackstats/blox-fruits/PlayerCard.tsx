"use client";

import { PlayerData } from "./BloxFruits"; // Assuming PlayerData is exported from here
import { timeAgo } from "@/lib/utils";
import { formatBeli, getItemIconUrl } from "@/lib/games/blox-fruits/utils";
import { MoreHorizontal } from "lucide-react";

interface PlayerCardProps {
  player: PlayerData;
  isSelected: boolean;
  onSelect: () => void;
  onMoreClick: (player: PlayerData) => void; // Add onMoreClick prop
}

const DetailPill = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex items-center justify-between px-2 py-0.5 rounded-md border border-zinc-700 bg-zinc-800/50 text-xs">
    <span className="text-zinc-400">{label}:</span>
    <span className="font-medium text-white ml-2">{value}</span>
  </div>
);

const IconDisplay = ({ name }: { name: string }) => {
  // Handle multiple items in a string, e.g., "Hallow Scythe, Cursed Dual Katana"
  const rawItemName = name?.split(',')[0].trim();
  const firstItem = rawItemName ? rawItemName.replace(/:\s*\d+$/, '').trim() : '';
  const iconUrl = getItemIconUrl(firstItem);

  if (!iconUrl || !firstItem) return <div className="w-10 h-10 flex items-center justify-center text-zinc-500">-</div>;
  
  return (
    <div className="w-10 h-10 p-1.5 rounded-md border border-zinc-700 bg-zinc-800/50 flex items-center justify-center">
      <img src={iconUrl} alt={firstItem} className="max-w-full max-h-full object-contain" />
    </div>
  );
};

export default function PlayerCard({ player, isSelected, onSelect, onMoreClick }: PlayerCardProps) {
  const isOnline = player.timestamp ? (Date.now() / 1000 - player.timestamp) <= 300 : false;

  return (
    <div className="border-b border-zinc-800">
      <div className="grid grid-cols-[auto_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr_auto] items-center gap-x-4 px-2 py-3 text-sm">
        {/* Column 1: Selector */}
        <div className="px-2">
          <button onClick={onSelect} className={`w-4 h-4 rounded-full border-2 ${isSelected ? 'bg-blue-500 border-blue-400' : 'border-zinc-600 hover:border-zinc-400'} transition-colors`}></button>
        </div>

        {/* Column 2: Account */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></span>
            <span className="font-bold text-white">{player.player}</span>
          </div>
          <div className="text-xs text-zinc-400 flex items-center gap-2">
            <span>Pc</span>
            <span className="text-blue-400 font-semibold">{player.level}</span>
            <span>|</span>
            <span>{player.v4_status || 'N/A'}</span>
          </div>
          <div className="text-xs text-zinc-500">
            Last updated: {player.timestamp ? timeAgo(player.timestamp) : 'never'}
          </div>
        </div>

        {/* Column 3: Details */}
        <div className="flex flex-col gap-1">
          <DetailPill label="Frags" value={player.fragments.toLocaleString()} />
          <DetailPill label="Beli" value={formatBeli(player.beli)} />
        </div>

        {/* Column 4: Race */}
        <div className="px-3 py-1 rounded-full border border-purple-500/50 bg-purple-500/10 text-purple-300 text-xs text-center">
          {player.race || 'N/A'}
        </div>

        {/* Column 5: Melee */}
        <IconDisplay name={player.melee} />

        {/* Column 6: A.Skills */}
        <div className="w-10 h-10 rounded-full border border-pink-500/50 bg-pink-500/10 text-pink-300 flex items-center justify-center font-bold">
          {player.awakened}
        </div>
        
        {/* Column 7: Pull Lever */}
        <div className="text-center text-zinc-500">{player.pull_lever || '-'}</div>

        {/* Column 8: Devil Fruit */}
        <IconDisplay name={player.devil_fruit} />

        {/* Column 9: Guns */}
        <IconDisplay name={player.guns} />

        {/* Column 10: Swords */}
        <IconDisplay name={player.swords} />

        {/* Column 11: Materials */}
        <IconDisplay name={player.materials} />

        {/* Column 12: Accessories */}
        <IconDisplay name={player.accessories} />

        {/* Column 13: More */}
        <button onClick={() => onMoreClick(player)} className="p-2 rounded-md hover:bg-zinc-800 text-zinc-400">
          <MoreHorizontal size={20} />
        </button>
      </div>
    </div>
  );
}
