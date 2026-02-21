export type ParsedCred = {
  username: string;
  password: string;
  cookie: string;
};

export function parseUserPassCookie(input: string): ParsedCred | null {
  // expected: username:pass:cookie (cookie may contain underscores etc.)
  const parts = input.split(":");
  if (parts.length < 3) return null;
  const [username, password, ...rest] = parts;
  const cookie = rest.join(":").trim();
  if (!username || !password || !cookie) return null;
  return { username: username.trim(), password: password.trim(), cookie };
}

import { DEFAULT_PROXY_URL } from "@/config";

export type CookieCheckResult = {
  ok: boolean;
  status: number;
  user?: { id: number; name: string };
  error?: string;
};

const ROBLOX_USERINFO = "https://www.roblox.com/mobileapi/userinfo"; // returns 200 with user info when cookie valid

async function fetchDirect(cookie: string): Promise<Response> {
  return fetch(ROBLOX_USERINFO, {
    credentials: "include",
    // We set Cookie header when possible. Many browsers forbid setting Cookie header from JS; if blocked, request will omit it.
    headers: {
      // Best effort; some environments (Electron) allow this.
      Cookie: ".ROBLOSECURITY=" + cookie,
      "X-CSRF-Token": "",
    } as any,
  });
}

async function fetchViaProxy(cookie: string, proxyUrl: string): Promise<Response> {
  // Support proxy bases like:
  //  - http://host/proxy
  //  - http://host/proxy?
  //  - http://host/proxy?target=<ignored>
  const hasQuery = proxyUrl.includes("?");
  const sep = hasQuery ? "&" : "?";
  const url = `${proxyUrl}${sep}url=${encodeURIComponent(ROBLOX_USERINFO)}`;
  return fetch(url, {
    method: "GET",
    headers: {
      // Some proxies remap custom header -> Cookie
      "X-Forward-Cookie": ".ROBLOSECURITY=" + cookie,
      // Others pass Cookie directly
      Cookie: ".ROBLOSECURITY=" + cookie,
      "User-Agent": "Mozilla/5.0",
    },
  } as RequestInit);
}

export async function checkRobloxCookie(cookie: string): Promise<CookieCheckResult> {
  try {
    let res: Response | null = null;
    try {
      res = await fetchDirect(cookie);
    } catch (e) {
      // ignore
    }

    // If direct blocked (likely CORS), try proxy from localStorage, then default config
    if (!res || res.status === 0 || res.type === "opaque" || res.status === 401 || res.status === 403) {
      const proxyUrl = localStorage.getItem("crasoko.proxyUrl") || DEFAULT_PROXY_URL || "";
      if (!proxyUrl) {
        return { ok: false, status: 0, error: "CORS blocked. Set proxy URL in localStorage 'crasoko.proxyUrl'." };
      }
      try {
        res = await fetchViaProxy(cookie, proxyUrl);
      } catch (e) {
        return { ok: false, status: 0, error: "Proxy request failed" };
      }
    }

    if (!res) return { ok: false, status: 0, error: "No response" };

    if (res.status === 200) {
      // Valid cookie; try read minimal fields
      try {
        const data = await res.json();
        const id = Number(data?.UserID ?? data?.id ?? 0);
        const name = String(data?.UserName ?? data?.name ?? "");
        return { ok: true, status: 200, user: { id, name } };
      } catch {
        return { ok: true, status: 200 };
      }
    }

    if (res.status === 401 || res.status === 403) {
      return { ok: false, status: res.status, error: "Cookie invalid or expired" };
    }

    return { ok: false, status: res.status, error: `Unexpected status ${res.status}` };
  } catch (err: any) {
    return { ok: false, status: 0, error: err?.message || "Unknown error" };
  }
}
