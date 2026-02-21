"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Activity, CircleAlert } from "lucide-react";

interface CookieCheckerPageProps {
  bulk: string;
  setBulk: (bulk: string) => void;
  checking: boolean;
  results: Array<{
    line: string;
    username: string;
    status: "live" | "die" | "skip";
    message: string;
    user?: { id?: number; name?: string };
  }>;
  setResults: (results: Array<any>) => void;
  onBulkCheck: () => Promise<void>;
}

export function CookieCheckerPage({
  bulk,
  setBulk,
  checking,
  results,
  setResults,
  onBulkCheck,
}: CookieCheckerPageProps) {
  // Removed activeTool state
  // Removed splitUsernames, splitPasswords, splitCookies states
  // Removed handleSplit function

  const hasRedeemed = useMemo(() => {
    try {
      const raw = localStorage.getItem("crasoko.redeemed") || "[]";
      const arr: string[] = JSON.parse(raw);
      return Array.isArray(arr) && arr.length > 0;
    } catch {
      return false;
    }
  }, []);

  if (!hasRedeemed) {
    return (
      <div className="flex-1 min-h-0 overflow-auto bg-zinc-950">
        <div className="p-6 md:p-8 min-h-[70vh] grid place-items-center">
          <Card className="w-full max-w-xl md:max-w-2xl text-center p-4 md:p-6 anim-in">
            <CardHeader>
              <div className="mx-auto mb-4 w-12 h-12 rounded-full border border-yellow-500/40 text-yellow-400 flex items-center justify-center text-2xl font-bold">!</div>
              <CardTitle className="text-2xl md:text-3xl">Access Required</CardTitle>
              <CardDescription className="mt-3 text-base md:text-lg">
                You need to redeem a valid key before using trackstats!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm md:text-base text-zinc-500">
                If you believe this is an error, please contact support.<br/>It's free and you can get it in the discord server!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const liveCount = useMemo(() => results.filter(r => r.status === 'live').length, [results]);
  const dieCount = useMemo(() => results.filter(r => r.status === 'die').length, [results]);
  const skipCount = useMemo(() => results.filter(r => r.status === 'skip').length, [results]);

  return (
    <div className="flex-1 min-h-0 overflow-auto p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Cookie Input Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-rose-500" />
              <CardTitle className="text-base">Cookie Input</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              id="cookie-input"
              value={bulk}
              onChange={(e) => setBulk(e.target.value)}
              placeholder={"Enter cookies in format:\nuser1:pass1:cookie1\nuser2:pass2:cookie2"}
              className="min-h-[120px] text-sm"
            />
          </CardContent>
          <CardFooter className="gap-2">
            <Button
              onClick={onBulkCheck}
              disabled={checking || !bulk.trim()}
              variant="destructive"
            >
              {checking ? "Checking…" : "Check Cookies"}
            </Button>
            <Button
              onClick={() => setResults([])}
              variant="secondary"
            >
              Clear Results
            </Button>
          </CardFooter>
        </Card>

        {/* Instructions Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CircleAlert className="w-5 h-5 text-rose-500" />
              <CardTitle className="text-base">Instructions</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>• Enter cookies in format: <code>user:pass:cookie</code></p>
            <p>• One cookie per line</p>
            <p>• Click "Check Cookies" to validate them</p>
          </CardContent>
        </Card>

        {/* Results Card */}
        {results.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Kết quả</CardTitle>
              <div className="flex items-center justify-between text-sm">
                <p className="text-muted-foreground">Tổng: {results.length}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="default">Live: {liveCount}</Badge>
                  <Badge variant="destructive">Die: {dieCount}</Badge>
                  <Badge variant="secondary">Bỏ qua: {skipCount}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">#</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead className="w-[120px]">Status</TableHead>
                      <TableHead>Message</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((r, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-muted-foreground">{i + 1}</TableCell>
                        <TableCell className="truncate" title={r.line}>
                          {r.username}
                          {r.user?.name ? <span className="text-muted-foreground"> ({r.user.name})</span> : null}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              r.status === "live"
                                ? "default"
                                : r.status === "die"
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {r.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="truncate" title={r.message}>{r.message}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
