
import {
  Activity,
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  LucideIcon,
} from 'lucide-react';

interface NavItem {
  title: string;
  url?: string;
  icon?: LucideIcon;
  items?: NavItem[];
}

interface ProjectItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

export const DATA = {
  user: {
    name: 'Skyleen',
    email: 'skyleen@example.com',
    avatar:
      'https://pbs.twimg.com/profile_images/1909615404789506048/MTqvRsjo_400x400.jpg',
  },
  teams: [
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
  ],
  navMain: [
    {
      title: 'Home',
      url: '/dashboard',
      icon: PieChart,
      items: [],
    },
    {
      title: 'Cookie Checker',
      url: '/cookie',
      icon: Activity,
      items: [],
    },
    {
      title: 'Redeem',
      url: '/redeem',
      icon: SquareTerminal,
      items: [],
    },
  ] 
};
