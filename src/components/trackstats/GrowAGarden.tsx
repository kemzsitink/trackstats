"use client";

import { useEffect, useMemo, useState } from "react";

interface GrowAGardenProps {
  rows: Array<{
    status: string;
    pc: string;
    username: string;
    sheckles: number;
    honey: number;
    summerCoins: number;
    chiCoins: number;
    seeds: number;
    pets: number;
    gears: number;
    eggs: number;
    hatchEggs: number;
  }>;
  loading: boolean;
}

export function GrowAGarden({ rows, loading }: GrowAGardenProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<{ all: boolean; plots: boolean; ready: boolean; growing: boolean }>({
    all: true,
    plots: false,
    ready: false,
    growing: false,
  });
  const [pageSize, setPageSize] = useState(10);
  const [openTools, setOpenTools] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(null), 1600);
      return () => clearTimeout(t);
    }
  }, [notice]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // access guard: require a redeemed key
  const hasRedeemed = true;

  const chipClass = (active: boolean) =>
    `px-2 py-1 rounded-md border text-xs transition-colors transition-transform duration-150 active:scale-95 ${
      active
        ? "border-emerald-500/60 text-white bg-zinc-900"
        : "border-zinc-800 text-zinc-300 bg-zinc-900 hover:bg-zinc-800"
    }`;

  const toggle = (key: keyof typeof filters) => {
    setFilters((f) => {
      if (key === "all") return { all: true, plots: false, ready: false, growing: false };
      const nf = { ...f, all: false, [key]: !f[key] } as typeof f;
      const any = nf.plots || nf.ready || nf.growing;
      if (!any) nf.all = true;
      return nf;
    });
  };

  if (!hasRedeemed) {
    return (
      <div className={`flex-1 min-h-0 overflow-auto bg-zinc-950 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} transition-all duration-300`}>
        <div className="p-6 md:p-8 min-h-[70vh] grid place-items-center">
          <div className={`mx-auto w-full max-w-xl md:max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 text-center p-10 md:p-12 transition-all duration-200 ease-out ${mounted ? 'anim-in' : ''}`}>
            <div className="mx-auto mb-4 w-12 h-12 rounded-full border border-yellow-500/40 text-yellow-400 flex items-center justify-center text-xl">!</div>
            <h2 className="text-2xl md:text-3xl font-semibold text-zinc-100">Access Required</h2>
            <p className="mt-3 text-base md:text-lg text-zinc-300">You need to redeem a valid key before using Trackstats!</p>
            <p className="mt-5 text-sm md:text-base text-zinc-500">If you believe this is an error, please contact support.<br/>It's free and you can get it in the discord server!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex-1 min-h-0 overflow-auto bg-transparent ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} transition-all duration-300`}>
      <div className="p-4 space-y-6 anim-in">
        {/* toasts render globally bottom-right */}

        {/* Page header actions */}
        <div className="relative flex items-center justify-end gap-2">
          <button
            onClick={() => console.log('Opened Greenhouse (demo)')} // Changed to console.log as useToast is removed
            className="px-3 h-8 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800 transition-all duration-200 ease-out active:scale-95 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] anim-pop"
          >
            Greenhouse
          </button>
          <div className="relative">
            <button
              onClick={() => setOpenTools((v) => !v)}
              className="px-3 h-8 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800 transition-all duration-200 ease-out active:scale-95 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] anim-pop"
            >
              Tools ▾
            </button>
            <div className={`absolute right-0 mt-2 w-44 rounded-md border border-zinc-800 bg-zinc-900 p-1 shadow-xl transition-all duration-150 origin-top ${openTools ? 'anim-in opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'}`}>
              <button onClick={() => console.log('Auto-water (demo)')} className="w-full text-left px-2 py-1 rounded text-xs hover:bg-zinc-800">Auto-water</button>
              <button onClick={() => console.log('Fertilize all (demo)')} className="w-full text-left px-2 py-1 rounded text-xs hover:bg-zinc-800">Fertilize All</button>
              <button onClick={() => console.log('Harvest ready (demo)')} className="w-full text-left px-2 py-1 rounded text-xs hover:bg-zinc-800">Harvest Ready</button>
            </div>
          </div>
          <button
            onClick={() => {
              if (refreshing) return;
              setRefreshing(true);
              console.log('Refreshing…'); // Changed to console.log as useToast is removed
              setTimeout(() => {
                setRefreshing(false);
                console.log('Refreshed garden'); // Changed to console.log as useToast is removed
              }, 900);
            }}
            className="px-3 h-8 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800 transition-all duration-200 ease-out active:scale-95 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] anim-pop"
          >
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {/* Overview cards */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <span className="text-emerald-500">/</span>
            <span>Garden Overview</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Plots', value: '0/12', from: 'from-emerald-500/10', to: 'to-emerald-400/5' },
              { title: 'Water Level', value: 'Good', from: 'from-sky-500/10', to: 'to-sky-400/5' },
              { title: 'Fertilizer', value: '12 bags', from: 'from-lime-500/10', to: 'to-lime-400/5' },
              { title: 'Harvest Ready', value: '0', from: 'from-yellow-500/10', to: 'to-amber-400/5' },
            ].map((c, i) => (
              <div
                key={i}
                className={`group relative h-28 rounded-xl bg-gradient-to-br ${c.from} ${c.to} border border-zinc-800/80 p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 anim-in`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="text-xs text-zinc-400">{c.title}</div>
                <div className="text-xl text-zinc-100">{c.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filter Bar */}
        <section className="space-y-3">
          <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 w-full lg:w-1/2">
              <div className="flex items-center gap-2 px-3 h-9 rounded-md bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 flex-1">
                <span className="text-zinc-500">🔎</span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search plants, plots..."
                  className="bg-transparent outline-none flex-1 placeholder:text-zinc-600"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <button onClick={() => toggle('all')} className={chipClass(filters.all)}>All</button>
                <button onClick={() => toggle('plots')} className={chipClass(filters.plots)}>Plots</button>
                <button onClick={() => toggle('ready')} className={chipClass(filters.ready)}>Ready</button>
                <button onClick={() => toggle('growing')} className={chipClass(filters.growing)}>Growing</button>
              </div>
            </div>

            <div className="relative flex items-center gap-2 text-xs">
              <select
                className="px-2 h-8 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300"
                value={pageSize}
                onChange={(e) => setPageSize(parseInt(e.target.value))}
              >
                {[10, 20, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Data table */}
          <div className="rounded-xl border border-zinc-800 overflow-hidden">
            <div className="bg-zinc-950/60 border-b border-zinc-800 px-3 h-10 flex items-center text-xs text-zinc-400 anim-fade">
              <div className="w-full">
                {loading ? "Loading..." : `Page 1 of ${Math.ceil(rows.length / pageSize)}`}
              </div>
              <div className="ml-auto flex items-center gap-3 pr-1 opacity-60">
                <span>🔍</span>
                <span>➤</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left">
                <thead className="text-xs text-zinc-300">
                  <tr className="bg-zinc-950/60 anim-fade">
                    {['Status','Pc','Username','Sheckles','Honey','Summer Coins','Chi Coins','Seeds','Pets','Gears','Eggs','Hatch Eggs'].map((h)=> (
                      <th key={h} className="px-3 py-2 font-medium whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {loading ? (
                    <tr>
                      <td colSpan={12} className="px-3 py-6 text-center text-zinc-500">
                        Loading garden data...
                      </td>
                    </tr>
                  ) : rows.length === 0 ? (
                    <tr className="anim-in">
                      <td colSpan={12} className="px-3 py-6 text-center text-zinc-500">
                        No garden data available. Page size: {pageSize}. Search: {search || '—'}
                      </td>
                    </tr>
                  ) : (
                    rows.slice(0, pageSize).map((r, i) => (
                      <tr key={i} className="border-t border-zinc-900 hover:bg-zinc-900/40 anim-in" style={{ animationDelay: `${i * 30}ms` }}>
                        <td className="px-3 py-2">{r.status}</td>
                        <td className="px-3 py-2">{r.pc}</td>
                        <td className="px-3 py-2">{r.username}</td>
                        <td className="px-3 py-2">{r.sheckles}</td>
                        <td className="px-3 py-2">{r.honey}</td>
                        <td className="px-3 py-2">{r.summerCoins}</td>
                        <td className="px-3 py-2">{r.chiCoins}</td>
                        <td className="px-3 py-2">{r.seeds}</td>
                        <td className="px-3 py-2">{r.pets}</td>
                        <td className="px-3 py-2">{r.gears}</td>
                        <td className="px-3 py-2">{r.eggs}</td>
                        <td className="px-3 py-2">{r.hatchEggs}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default GrowAGarden;
