"use client";

import { useEffect, useState } from "react";
import MainContent from "@/components/MainContent";

interface TrackCard {
  id: string;
  title: string;
  image: string;
  status: string;
  href: string;
}

export default function DashboardPage() {
  const [trackCards, setTrackCards] = useState<TrackCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrackCards = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/v1/trackstats/list");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTrackCards(data.trackCards);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrackCards();
  }, []);

  if (error) {
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;
  }

  return <MainContent trackCards={trackCards} loading={loading} onSelect={() => {}} />;
}
