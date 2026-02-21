// Lightweight admin store persisted in localStorage
// Keys
const K = {
  allowEmails: "admin.allow.emails",
  blockEmails: "admin.block.emails",
  blockIPs: "admin.block.ips",
  logs: "admin.logs",
  ips: "admin.ips",
  lastIp: "admin.last_ip",
  files: "admin.files", // map: filename -> { mime, dataUrl, size, ts }
};

export type AdminLog = {
  ts: number;
  type: string;
  detail?: any;
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function writeJSON(key: string, value: any) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// Email allow/block
export function getAllowEmails(): string[] {
  return readJSON<string[]>(K.allowEmails, []);
}
export function setAllowEmails(list: string[]) {
  writeJSON(K.allowEmails, Array.from(new Set(list.map((e) => e.trim().toLowerCase()).filter(Boolean))));
  try { window.dispatchEvent(new Event("admin_access_updated")); } catch {}
}
export function getBlockEmails(): string[] {
  return readJSON<string[]>(K.blockEmails, []);
}
export function setBlockEmails(list: string[]) {
  writeJSON(K.blockEmails, Array.from(new Set(list.map((e) => e.trim().toLowerCase()).filter(Boolean))));
  try { window.dispatchEvent(new Event("admin_access_updated")); } catch {}
}

// IP block and seen IPs
export function getBlockIPs(): string[] {
  return readJSON<string[]>(K.blockIPs, []);
}
export function setBlockIPs(list: string[]) {
  writeJSON(K.blockIPs, Array.from(new Set(list.map((e) => e.trim()).filter(Boolean))));
  try { window.dispatchEvent(new Event("admin_access_updated")); } catch {}
}
export function addSeenIP(ip: string) {
  const ips = new Set(readJSON<string[]>(K.ips, []));
  ips.add(ip);
  writeJSON(K.ips, Array.from(ips));
  try { localStorage.setItem(K.lastIp, ip); } catch {}
}
export function getSeenIPs(): string[] {
  return readJSON<string[]>(K.ips, []);
}
export function getLastIP(): string | null {
  try { return localStorage.getItem(K.lastIp); } catch { return null; }
}

// Logs
export function addLog(entry: AdminLog) {
  const logs = readJSON<AdminLog[]>(K.logs, []);
  logs.unshift({ ...entry, ts: entry.ts ?? Date.now() });
  writeJSON(K.logs, logs.slice(0, 500)); // cap
}
export function getLogs(): AdminLog[] {
  return readJSON<AdminLog[]>(K.logs, []);
}

// Files: filename -> meta
export type AdminFile = { name: string; mime: string; size: number; dataUrl: string; ts: number };
export function listFiles(): AdminFile[] {
  const map = readJSON<Record<string, AdminFile>>(K.files, {});
  return Object.values(map).sort((a, b) => b.ts - a.ts);
}
export async function saveFile(f: File): Promise<AdminFile> {
  const buf = await f.arrayBuffer();
  const b64 = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(f);
  });
  const meta: AdminFile = { name: f.name, mime: f.type || "application/octet-stream", size: buf.byteLength, dataUrl: b64, ts: Date.now() };
  const map = readJSON<Record<string, AdminFile>>(K.files, {});
  map[f.name] = meta;
  writeJSON(K.files, map);
  addLog({ ts: Date.now(), type: "file_upload", detail: { name: f.name, size: meta.size, mime: meta.mime } });
  return meta;
}
export function deleteFile(name: string) {
  const map = readJSON<Record<string, AdminFile>>(K.files, {});
  if (map[name]) {
    delete map[name];
    writeJSON(K.files, map);
    addLog({ ts: Date.now(), type: "file_delete", detail: { name } });
  }
}
export function getFile(name: string): AdminFile | null {
  const map = readJSON<Record<string, AdminFile>>(K.files, {});
  return map[name] || null;
}

export function isEmailBlocked(email?: string | null): boolean {
  if (!email) return false;
  const e = email.toLowerCase();
  return new Set(getBlockEmails()).has(e);
}
export function isEmailAllowed(email?: string | null): boolean {
  if (!email) return false;
  const e = email.toLowerCase();
  const allow = getAllowEmails();
  return allow.length === 0 || new Set(allow).has(e);
}
export function isIPBlocked(ip?: string | null): boolean {
  if (!ip) return false;
  return new Set(getBlockIPs()).has(ip);
}
