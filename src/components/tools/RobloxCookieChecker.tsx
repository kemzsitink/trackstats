import { useState } from "react";
import { parseUserPassCookie, checkRobloxCookie } from "@/lib/roblox";
import { useToast } from "@/components/ui/toast";

export function RobloxCookieChecker({ onClose }: { onClose: () => void }) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const onCheck = async () => {
    const parsed = parseUserPassCookie(value.trim());
    if (!parsed) {
      toast({ description: "Format phải là username:password:.ROBLOSECURITY", tone: "error" });
      return;
    }
    setLoading(true);
    try {
      const res = await checkRobloxCookie(parsed.cookie);
      if (res.ok) {
        const label = res.user ? `${res.user.name || "User"} (#${res.user.id || "?"})` : "Valid";
        toast({ title: "Cookie live", description: label, tone: "success", durationMs: 3000 });
      } else {
        toast({ title: "Cookie die", description: res.error || `Status ${res.status}` , tone: "error", durationMs: 3200 });
      }
    } finally {
      setLoading(false);
    }
  };

  const onHelp = () => {
    toast({
      title: "Hướng dẫn",
      description: "Dán chuỗi username:password:.ROBLOSECURITY rồi bấm Check. Proxy đã được cấu hình sẵn.",
      tone: "info",
      durationMs: 4200,
    });
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs text-zinc-400">username:password:.ROBLOSECURITY</label>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="name:pass:_|WARNING:..."
        className="w-full h-9 rounded-md bg-zinc-900 border border-zinc-800 px-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:border-zinc-600"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={onCheck}
          disabled={loading || !value.trim()}
          className="px-3 h-9 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-200 text-xs disabled:opacity-50 hover:bg-zinc-800 active:scale-95 transition"
        >
          {loading ? "Checking…" : "Check Cookie"}
        </button>
        <button onClick={onHelp} className="px-3 h-9 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800">Help</button>
        <div className="flex-1" />
        <button onClick={onClose} className="px-3 h-9 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs hover:bg-zinc-800">Close</button>
      </div>
    </div>
  );
}
