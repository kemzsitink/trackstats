'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation'; // Import usePathname

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
} from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import { DATA } from '@/data/sidebar';
import { TeamSwitcher } from './TeamSwitcher';
import { NavMain } from './NavMain';
import { NavProject } from './NavProject';
import { NavUser } from './NavUser';

// Helper function to format breadcrumb segments
const formatSegment = (segment: string) => {
  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const AppSidebar = ({ children }: { children: React.ReactNode }) => {
  const isMobile = useIsMobile();
  const [activeTeam, setActiveTeam] = React.useState(DATA.teams[0]);
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (!activeTeam) return null;

  return (
    <SidebarProvider>
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>
          <TeamSwitcher
            isMobile={isMobile}
            activeTeam={activeTeam}
            setActiveTeam={setActiveTeam}
          />
        </SidebarHeader>

        <SidebarContent>
          <NavMain />
          <NavProject isMobile={isMobile} />
        </SidebarContent>
        <SidebarFooter />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-10 bg-background flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">ShoukoV2</BreadcrumbLink>
                </BreadcrumbItem>
                {segments.length > 0 && <BreadcrumbSeparator />}
                {segments.map((segment, index) => {
                  const href = `/${segments.slice(0, index + 1).join('/')}`;
                  const isLast = index === segments.length - 1;
                  return (
                    <React.Fragment key={href}>
                      <BreadcrumbItem>
                        {isLast ? (
                          <BreadcrumbPage>{formatSegment(segment)}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink href={href}>{formatSegment(segment)}</BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                      {!isLast && <BreadcrumbSeparator />}
                    </React.Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="ml-auto pr-4">
            <NavUser isMobile={isMobile} />
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};