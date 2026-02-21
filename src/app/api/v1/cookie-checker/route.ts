import { NextResponse } from "next/server";
import { parseUserPassCookie, checkRobloxCookie } from "@/lib/roblox";

export async function POST(request: Request) {
  const { bulk } = await request.json();

  const lines = bulk
    .split(/\r?\n/)
    .map((l: string) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return NextResponse.json({ error: "Please enter at least one line" }, { status: 400 });
  }

  const results: Array<{
    line: string;
    username: string;
    status: "live" | "die" | "skip";
    message: string;
    user?: { id?: number; name?: string };
  }> = [];

  for (const line of lines) {
    const p = parseUserPassCookie(line);
    if (!p) {
      results.push({ line, username: "-", status: "skip", message: "Invalid format", user: undefined });
      continue;
    }
    try {
      const res = await checkRobloxCookie(p.cookie);
      if (res.ok) {
        results.push({
          line,
          username: p.username,
          status: "live",
          message: res.user?.name ? `OK (${res.user.name})` : "OK",
          user: { id: res.user?.id, name: res.user?.name },
        });
      } else {
        results.push({
          line,
          username: p.username,
          status: "die",
          message: res.error || `Status ${res.status}`,
        });
      }
    } catch (e: any) {
      results.push({ line, username: p.username, status: "die", message: e?.message || "unknown" });
    }
    // tiny delay to avoid hammering
    await new Promise((r) => setTimeout(r, 120));
  }

  return NextResponse.json({ results });
}
