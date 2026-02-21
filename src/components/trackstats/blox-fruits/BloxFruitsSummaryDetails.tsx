"use client";

import React from 'react';
import { getItemIconUrl } from '@/lib/games/blox-fruits/utils';
import { PlayerData } from './BloxFruits';

interface BloxFruitsSummaryDetailsProps {
  player: PlayerData;
}

// Helper to check if an item is present in a comma-separated string
const hasItem = (itemString: string | undefined, itemName: string): number => {
  if (!itemString) return 0;
  // Handle variations like "Cursed Dual Katana" and "CDK"
  const normalizedItemName = itemName.toLowerCase();
  
  const items = itemString.split(',').map(item => item.trim().toLowerCase());
  
  if (normalizedItemName === 'cursed dual katana' && (items.includes('cursed dual katana') || items.includes('cdk'))) {
    return 1;
  }
  if (normalizedItemName === 'skull guitar' && (items.includes('skull guitar') || items.includes('soul guitar'))) {
    return 1;
  }
  
  return items.includes(normalizedItemName) ? 1 : 0;
};

// Helper to extract item name and count from a string (e.g., "Bones: 1200" or "Control (x2)")
const parseItemAndCount = (itemString: string | undefined, targetItemName: string, category: 'melee' | 'swords' | 'guns' | 'accessories' | 'materials' | 'fruits'): { name: string; count: number } => {
  if (!itemString) return { name: targetItemName, count: 0 };

  const items = itemString.split(',').map(item => item.trim());
  const normalizedTargetName = targetItemName.toLowerCase();

  for (const item of items) {
    if (category === 'materials') {
      const match = item.match(/^(.*?):\s*(\d+)$/);
      if (match && match[1].trim().toLowerCase() === normalizedTargetName) {
        return { name: targetItemName, count: parseInt(match[2], 10) };
      }
    } else if (category === 'fruits') {
      const match = item.match(/^(.*?)\s*\(x(\d+)\)$/);
      if (match) {
        const parsedName = match[1].trim().toLowerCase();
        if (parsedName === normalizedTargetName) {
          return { name: targetItemName, count: parseInt(match[2], 10) };
        }
      } else if (item.toLowerCase() === normalizedTargetName) {
        // For fruits without explicit count like "Leopard" which might be stored simply as "Leopard"
        return { name: targetItemName, count: 1 };
      }
    } else { // default for melee, swords, guns, accessories
      if (item.toLowerCase() === normalizedTargetName) {
        return { name: targetItemName, count: 1 };
      }
    }
  }
  return { name: targetItemName, count: 0 };
};


const ItemBlock: React.FC<{
  title: string;
  items: { name: string; alt: string; category: 'melee' | 'swords' | 'guns' | 'accessories' | 'materials' | 'fruits'; count?: number }[];
  playerData: PlayerData;
  isPullLever?: boolean;
}> = ({ title, items, playerData, isPullLever = false }) => {
  return (
    <div
      className="flex-shrink-0 flex flex-wrap gap-2 justify-center items-center p-1 rounded-full border border-zinc-700 bg-zinc-800/50 text-center transition-colors duration-150"
      style={{
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        border: '1.25px solid rgb(46, 46, 46)',
        borderRadius: '9999px',
        display: 'flex',
        flexShrink: '0',
        gap: '12px',
        justifyContent: 'center',
        padding: '4px 12px',
        textAlign: 'center',
      }}
    >
      <span className="text-sm font-bold text-zinc-300 mr-2">{title}:</span>
      
      {isPullLever ? (
        <span className="flex items-center gap-1">
          {getItemIconUrl("pull_lever") ? (
            <img src={getItemIconUrl("pull_lever")} alt="Pull Lever" className="w-5 h-5 object-contain" />
          ) : (
            <span className="w-5 h-5 flex items-center justify-center text-xs text-zinc-500 border border-zinc-700 rounded-md">PL</span> // Placeholder
          )}
          <span className="text-sm font-semibold">{playerData.pull_lever === "Yes" ? 1 : 0}</span>
        </span>
      ) : (
        items.map((item, index) => {
          // Determine the display name for the icon URL
          let itemNameForIcon = item.name;
          if (item.name === "Skull Guitar") {
            itemNameForIcon = "skull_guitar";
          } else if (item.name === "Cursed Dual Katana") {
            itemNameForIcon = "cursed_dual_katana";
          } else if (item.name === "Dojo Belt (Black)") {
            itemNameForIcon = "dojo_belt__black_";
          } else if (item.name === "Sanguine Art") {
            itemNameForIcon = "sanguine_art";
          } else if (item.name === "Godhuman") {
            itemNameForIcon = "godhuman";
          }
          
          const iconUrl = getItemIconUrl(itemNameForIcon);
          
          let currentCount;
          // For Melee/Swords/Guns/Accessories, we treat them as 1 (hasItem)
          if (item.category === 'melee' || item.category === 'swords' || item.category === 'guns' || item.category === 'accessories') {
            currentCount = hasItem(playerData[item.category], item.name);
          } else {
            // For Fruits/Materials, use the parser for count
            currentCount = parseItemAndCount(playerData[item.category], item.name, item.category).count;
          }

          if (!iconUrl) {
            // Log missing icons if needed, but return null to skip rendering broken images
            // console.warn(`Icon not found for item: ${item.name} (Category: ${item.category})`);
            return null; 
          }

          // RENDER ALL ITEMS, REGARDLESS OF COUNT (0 or > 0)
          return (
            <span key={index} className="flex items-center gap-1" title={item.name}>
              <img src={iconUrl} alt={item.alt} className="w-6 h-6 object-contain" />
              <span className="text-sm font-semibold text-zinc-300">{currentCount}</span>
            </span>
          );
        })
      )}
    </div>
  );
};

export default function BloxFruitsSummaryDetails({ player }: BloxFruitsSummaryDetailsProps) {
  
  // --- Melee ---
  const meleeItems = [
    { name: "Godhuman", alt: "GodHuman", category: "melee" as const },
    { name: "Sanguine Art", alt: "SanguineArt", category: "melee" as const },
    { name: "Sharkman Karate", alt: "Sharkman Karate", category: "melee" as const },
    { name: "Death Step", alt: "Death Step", category: "melee" as const },
    { name: "Electric Claw", alt: "Electric Claw", category: "melee" as const },
    { name: "Dragon Talon", alt: "Dragon Talon", category: "melee" as const },
  ];
  
  // --- Swords ---
  const swordItems = [
    { name: "True Triple Katana", alt: "True Triple Katana", category: "swords" as const },
    { name: "Hallow Scythe", alt: "Hallow Scythe", category: "swords" as const },
    { name: "Cursed Dual Katana", alt: "Cursed Dual Katana", category: "swords" as const },
    { name: "Shark Anchor", alt: "Shark Anchor", category: "swords" as const },
    { name: "Dark Dagger", alt: "Dark Dagger", category: "swords" as const },
    { name: "Dragonheart", alt: "Dragonheart", category: "swords" as const },
    { name: "Tushita", alt: "Tushita", category: "swords" as const },
    { name: "Yama", alt: "Yama", category: "swords" as const },
    { name: "Triple Dark Blade", alt: "Triple Dark Blade", category: "swords" as const },
  ];

  // --- Guns ---
  const gunItems = [
    { name: "Skull Guitar", alt: "Skull Guitar (Soul Guitar)", category: "guns" as const },
    { name: "Dragonstorm", alt: "Dragonstorm", category: "guns" as const },
    { name: "Kabucha", alt: "Kabucha", category: "guns" as const },
    { name: "Bizarre Revolver", alt: "Bizarre Revolver", category: "guns" as const },
    { name: "Acidum Rifle", alt: "Acidum Rifle", category: "guns" as const },
  ];

  // --- Accessories ---
  const accessoryItems = [
    { name: "Dojo Belt (Black)", alt: "Dojo Belt (Black)", category: "accessories" as const },
    { name: "Valkyrie Helm", alt: "Valkyrie Helm", category: "accessories" as const },
    { name: "Dark Coat", alt: "Dark Coat", category: "accessories" as const },
    { name: "Leviathan Crown", alt: "Leviathan Crown", category: "accessories" as const },
    { name: "Leviathan Shield", alt: "Leviathan Shield", category: "accessories" as const },
    { name: "Sanguine Cloak", alt: "Sanguine Cloak", category: "accessories" as const },
    { name: "Ghoul Mask", alt: "Ghoul Mask", category: "accessories" as const },
    { name: "Kitsune Mask", alt: "Kitsune Mask", category: "accessories" as const },
    { name: "Dragon Mantle", alt: "Dragon Mantle", category: "accessories" as const },
  ];

  // --- Fruits (Mythical/Legendary/High Value) ---
  const fruitItems = [
    { name: "Kitsune", alt: "Kitsune", category: "fruits" as const },
    { name: "Dragon", alt: "Dragon", category: "fruits" as const },
    { name: "Leopard", alt: "Leopard", category: "fruits" as const },
    { name: "Mammoth", alt: "Mammoth", category: "fruits" as const },
    { name: "T-Rex", alt: "T-Rex", category: "fruits" as const },
    { name: "Dough", alt: "Dough", category: "fruits" as const },
    { name: "Shadow", alt: "Shadow", category: "fruits" as const },
    { name: "Venom", alt: "Venom", category: "fruits" as const },
    { name: "Control", alt: "Control", category: "fruits" as const },
    { name: "Spirit", alt: "Spirit", category: "fruits" as const },
    { name: "Gravity", alt: "Gravity", category: "fruits" as const },
    { name: "Sound", alt: "Sound", category: "fruits" as const },
    { name: "Blizzard", alt: "Blizzard", category: "fruits" as const },
    { name: "Buddha", alt: "Buddha", category: "fruits" as const },
    { name: "Portal", alt: "Portal", category: "fruits" as const },
  ];

  // --- Materials ---
  const materialItems = [
    { name: "Mirror Fractal", alt: "Mirror Fractal", category: "materials" as const },
    { name: "Leviathan Heart", alt: "Leviathan Heart", category: "materials" as const },
    { name: "Dark Fragment", alt: "Dark Fragment", category: "materials" as const },
    { name: "Leviathan Scale", alt: "Leviathan Scale", category: "materials" as const },
    { name: "Yeti Fur", alt: "Yeti Fur", category: "materials" as const },
    { name: "Ectoplasm", alt: "Ectoplasm", category: "materials" as const },
    { name: "Bones", alt: "Bones", category: "materials" as const },
  ];
  
  // Loại bỏ các biến render...Block để các khối luôn hiển thị
  
  return (
    <div className="w-full bg-zinc-950" style={{ backgroundColor: 'rgb(15, 15, 15)' }}>
      <div className="overflow-x-auto overflow-y-auto">
        <div className="flex justify-center w-full">
          <div
            className="flex flex-wrap gap-2 justify-center p-4"
            style={{
              display: 'flex',
              flexFlow: 'row wrap',
              flexWrap: 'wrap',
              gap: '8px',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            {/* Pull Lever (Always display) */}
            <ItemBlock
              title="Pull Lever"
              playerData={player}
              items={[]} 
              isPullLever={true}
            />

            {/* Melee */}
            <ItemBlock
              title="Melee"
              playerData={player}
              items={meleeItems}
            />

            {/* Swords */}
            <ItemBlock
              title="Swords"
              playerData={player}
              items={swordItems}
            />

            {/* Guns */}
            <ItemBlock
              title="Guns"
              playerData={player}
              items={gunItems}
            />

            {/* Accessories */}
            <ItemBlock
              title="Accessories"
              playerData={player}
              items={accessoryItems}
            />

            {/* Fruits */}
            <ItemBlock
              title="Fruits"
              playerData={player}
              items={fruitItems}
            />

            {/* Materials */}
            <ItemBlock
              title="Materials"
              playerData={player}
              items={materialItems}
            />

          </div>
        </div>
      </div>
    </div>
  );
}