import React from "react";

interface SummaryCardProps {
  title: React.ReactNode;
  children: React.ReactNode;
}

export default function SummaryCard({ title, children }: SummaryCardProps) {
  return (
    <div className="h-24 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center transition-colors hover:border-zinc-700">
      <div className="text-center">
        <div className="text-xs text-zinc-400">{title}</div>
        <div className="text-2xl text-zinc-100">{children}</div>
      </div>
    </div>
  );
}
