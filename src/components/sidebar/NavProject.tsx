'use client';

import * as React from 'react';
import {
  SidebarGroup,
  SidebarMenu,
  NavItem,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';

interface NavProjectProps {
  isMobile: boolean;
}

interface TrackCard {
  title: string;
  href: string;
  image: string;
}

export const NavProject = ({ isMobile }: NavProjectProps) => {
  const [trackCards, setTrackCards] = React.useState<TrackCard[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchTrackStats = async () => {
      try {
        const response = await fetch('/api/v1/trackstats/list');
        if (!response.ok) {
          throw new Error('Failed to fetch track stats');
        }
        const data = await response.json();
        setTrackCards(data.trackCards);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrackStats();
  }, []);

  return (
    <SidebarGroup>
      <SidebarMenu>
        {isLoading && (
          <>
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-6 w-full" />
          </>
        )}
        {error && <p className="text-red-500 text-xs">{error}</p>}
        {!isLoading && !error && trackCards.map((item) => (
          <NavItem key={item.href} href={item.href} label={item.title} image={item.image} />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};
