"use client";

import { useMemo, useState } from "react";
import { CookieCheckerPage } from "@/components/CookieCheckerPage";
import { useToast } from "@/components/ui/toast";

export default function CookieChecker() {
  const { toast } = useToast();
  const [bulk, setBulk] = useState("");
  const [checking, setChecking] = useState(false);
  const [results, setResults] = useState<Array<{
    line: string;
    username: string;
    status: "live" | "die" | "skip";
    message: string;
    user?: { id?: number; name?: string };
  }>>([]);

  const onBulkCheck = async () => {
    setChecking(true);
    try {
      const response = await fetch("/api/cookie-checker", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bulk }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast({ description: data.error || "An error occurred", tone: "error" });
        return;
      }

      setResults(data.results);
    } catch (error: any) {
      toast({ description: error?.message || "An unknown error occurred", tone: "error" });
    } finally {
      setChecking(false);
    }
  };

  return (
    <CookieCheckerPage
      bulk={bulk}
      setBulk={setBulk}
      checking={checking}
      results={results}
      setResults={setResults}
      onBulkCheck={onBulkCheck}
    />
  );
}