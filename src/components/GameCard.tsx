"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GameCardProps {
  id: string;
  title: string;
  image: string;
  href: string;
  status: string;
}

export function GameCard({ id, title, image, href, status }: GameCardProps) {
  return (
    <Link href={href} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:shadow-lg hover:shadow-blue-500/10">
        <CardHeader className="p-0">
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-110"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg text-white truncate">{title}</h3>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Badge variant={status === "Online" ? "default" : "destructive"} className="bg-emerald-600">
            {status}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
