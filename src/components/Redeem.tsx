import { useEffect, useMemo, useState } from "react";
import { addLog } from "@/lib/adminStore";
import { isValidRedeemKey, REDEEM_KEYS } from "@/data/redeemKeys";

export function Redeem() {
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [noticeVisible, setNoticeVisible] = useState(false);
  const [validCount, setValidCount] = useState(0);

  const redeemed = useMemo(() => {
    try {
      const raw = localStorage.getItem("crasoko.redeemed") || "[]";
      return new Set<string>(JSON.parse(raw));
    } catch {
      return new Set<string>();
    }
  }, []);

  useEffect(() => {
    if (notice) {
      const raf = requestAnimationFrame(() => setNoticeVisible(true));
      const hide = setTimeout(() => setNoticeVisible(false), 1800);
      const clear = setTimeout(() => setNotice(null), 2000);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(hide);
        clearTimeout(clear);
      };
    } else {
      setNoticeVisible(false);
    }
  }, [notice]);

  useEffect(() => {
    // live count valid keys in input
    const lines = input.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const count = lines.filter((l) => isValidRedeemKey(l) && !redeemed.has(l)).length;
    setValidCount(count);
  }, [input, redeemed]);

  const onRedeem = () => {
    const lines = input.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (!lines.length) {
      setNotice("Please enter your redeem key, it cannot be empty =((");
      try { addLog({ ts: Date.now(), type: "redeem_empty" }); } catch {}
      return;
    }
    const newlyRedeemed: string[] = [];
    for (const line of lines) {
      if (isValidRedeemKey(line) && !redeemed.has(line)) {
        newlyRedeemed.push(line);
        redeemed.add(line);
      }
    }
    try {
      localStorage.setItem("crasoko.redeemed", JSON.stringify(Array.from(redeemed)));
    } catch {}

    if (newlyRedeemed.length) {
      setNotice(`Redeem successfull ! , your redeem key is valid, have fun! ${newlyRedeemed.length}`);
      try { addLog({ ts: Date.now(), type: "redeem_success", detail: { count: newlyRedeemed.length } }); } catch {}
    } else {
      setNotice("Redeem failed, please check your redeem key again");
      try { addLog({ ts: Date.now(), type: "redeem_failed" }); } catch {}
    }
  };

  return (
    <div className="flex-1 min-h-0 overflow-auto bg-zinc-950">
      <div className="p-4 space-y-4">
        {notice && (
          <div className={`mx-auto max-w-xl flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 text-yellow-300 text-sm px-3 py-2 shadow-[inset_0_0_0_1px_rgba(234,179,8,0.05)] transition-all duration-200 ease-out ${noticeVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-1 scale-[0.98]'} }`}>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">⚠️</span>
            <span className="flex-1">{notice}</span>
          </div>
        )}

        <section className="relative rounded-xl border border-zinc-800/80 bg-zinc-900/70 overflow-hidden">
          <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[220px] rounded-full bg-gradient-to-br from-blue-500/10 via-fuchsia-500/5 to-transparent blur-3xl" />

          <div className="px-5 py-4 flex items-center gap-2 text-sm text-zinc-300">
            <span className="text-blue-500">/</span>
            <span>Redeem Key</span>
            <span className="ml-auto text-xs text-zinc-400">Valid keys here: {validCount}</span>
          </div>

          <div className="px-5 pb-5">
            <div className="rounded-md border border-zinc-800 bg-zinc-950/50">
              <textarea
                className="w-full h-32 bg-transparent text-sm text-zinc-200 p-3 outline-none resize-y placeholder:text-zinc-500"
                placeholder={"Your redeem key"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <div className="pt-3">
              <button
                onClick={onRedeem}
                className="px-3 h-8 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800 transition-colors transition-transform duration-150 active:scale-95"
              >
                Redeem
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
