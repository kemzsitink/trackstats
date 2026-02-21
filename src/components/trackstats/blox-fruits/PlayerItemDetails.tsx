// src/components/trackstats/blox-fruits/PlayerItemDetails.tsx
"use client";

import React, { useMemo } from 'react';
import { getItemIconUrl } from '@/lib/games/blox-fruits/utils';
import { PlayerData } from './BloxFruits'; // Assuming PlayerData is exported from here

interface PlayerItemDetailsProps {
  player: PlayerData;
}

// Reusing parsePlayerItems from BloxFruitsSummaryDetails.tsx
const parsePlayerItems = (itemString: string | undefined, category: 'melee' | 'swords' | 'guns' | 'accessories' | 'materials' | 'fruits'): { name: string; count: number }[] => {
  if (!itemString) return [];

  return itemString.split(',').map(item => {
    const trimmedItem = item.trim();
    let name = trimmedItem;
    let count = 1; // Default count if not specified

    if (category === 'materials') {
      const match = trimmedItem.match(/^(.*?):\s*(\d+)$/);
      if (match) {
        name = match[1].trim();
        count = parseInt(match[2], 10);
      }
    } else if (category === 'fruits') {
      const match = trimmedItem.match(/^(.*?)\s*\(x(\d+)\)$/);
      if (match) {
        name = match[1].trim();
        count = parseInt(match[2], 10);
      }
    }
    return { name, count };
  }).filter(item => item.name); // Filter out empty names
};

const ItemDisplayBlock: React.FC<{
  title: string;
  items: { name: string; count: number; category: 'melee' | 'swords' | 'guns' | 'accessories' | 'materials' | 'fruits' }[];
}> = ({ title, items }) => {
  if (items.length === 0) return null;

  return (
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-zinc-200 mb-2">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => {
          const iconUrl = getItemIconUrl(item.name);
          return (
            <div key={index} className="flex items-center gap-2 p-2 rounded-md bg-zinc-800 border border-zinc-700">
              {iconUrl ? (
                <img src={iconUrl} alt={item.name} className="w-8 h-8 object-contain" />
              ) : (
                <span className="w-8 h-8 flex items-center justify-center text-sm text-zinc-500 border border-zinc-600 rounded-md">{item.name.substring(0, 1)}</span>
              )}
              <span className="text-sm text-zinc-300">{item.name}</span>
              {item.count > 1 && <span className="text-xs text-zinc-400">({item.count})</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default function PlayerItemDetails({ player }: PlayerItemDetailsProps) {
  const devilFruitItems = useMemo(() => parsePlayerItems(player.devil_fruit, 'fruits'), [player.devil_fruit]); // Devil Fruit is a single item, but parsePlayerItems returns an array
  const gunItems = useMemo(() => parsePlayerItems(player.guns, 'guns'), [player.guns]);
  const swordItems = useMemo(() => parsePlayerItems(player.swords, 'swords'), [player.swords]);
  const materialItems = useMemo(() => parsePlayerItems(player.materials, 'materials'), [player.materials]);
  const accessoryItems = useMemo(() => parsePlayerItems(player.accessories, 'accessories'), [player.accessories]);

  return (
    <div className="p-4">
      {devilFruitItems.length > 0 && (
        <ItemDisplayBlock
          title="Devil Fruit"
          items={devilFruitItems.map(item => ({ ...item, category: 'fruits' }))}
        />
      )}
      {gunItems.length > 0 && (
        <ItemDisplayBlock
          title="Guns"
          items={gunItems.map(item => ({ ...item, category: 'guns' }))}
        />
      )}
      {swordItems.length > 0 && (
        <ItemDisplayBlock
          title="Swords"
          items={swordItems.map(item => ({ ...item, category: 'swords' }))}
        />
      )}
      {materialItems.length > 0 && (
        <ItemDisplayBlock
          title="Materials"
          items={materialItems.map(item => ({ ...item, category: 'materials' }))}
        />
      )}
      {accessoryItems.length > 0 && (
        <ItemDisplayBlock
          title="Accessories"
          items={accessoryItems.map(item => ({ ...item, category: 'accessories' }))}
        />
      )}
    </div>
  );
}
