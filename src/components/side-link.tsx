"use client";

import Link from "next/link";
import React, { Fragment } from "react";
import {
  SearchCheck,
  LineChart,
  Bot,
  MemoryStick,
  Wrench,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export type TSideLink = {
  name: string;
  route: string;
  icon?: "SearchCheck" | "LineChart" | "Bot" | "MemoryStick" | "Wrench";
};

const icons = {
  SearchCheck: SearchCheck,
  LineChart: LineChart,
  Bot: Bot,
  MemoryStick: MemoryStick,
  Wrench: Wrench,
};

export default function SideLink({
  sideLinks,
  type,
}: {
  sideLinks: TSideLink[];
  type?: string;
}) {
  const activePathName = usePathname();
  const routesLength = sideLinks.length;

  return (
    <nav className="relative border-r px-4 text-sm">
      <ul className="group mt-2 flex h-full w-14 flex-col gap-y-2 duration-200 hover:w-36">
        {sideLinks.map((sideLink, index) => {
          const Icon = icons[sideLink.icon!];
          return (
            <Fragment key={sideLink.route}>
              <li className="relative w-full">
                <Link
                  href={sideLink.route}
                  className={cn(
                    "group relative flex items-center rounded-md py-4 pl-2 text-muted-foreground duration-200 hover:text-foreground",
                    {
                      "font-semibold text-foreground": activePathName.includes(
                        sideLink.route,
                      ),
                    },
                  )}
                >
                  <Icon size={20} className="min-w-10" />
                  <p className="whitespace-nowrap opacity-0 duration-200 group-hover:opacity-100">
                    {sideLink.name}
                  </p>
                </Link>
                {activePathName.includes(sideLink.route) && (
                  <motion.div
                    layoutId={`${type === "PE2" ? "PE2-side-active-route" : "PCB-side-active-route"}`}
                    className="absolute bottom-0 -z-10 h-full w-full rounded-md bg-active-background"
                  ></motion.div>
                )}
              </li>
              {index < routesLength - 1 && (
                <div>
                  <Separator />
                </div>
              )}
            </Fragment>
          );
        })}
      </ul>
      {(type === "PE2" || type === "PCB") && (
        <Popover>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <PopoverTrigger className="absolute bottom-4 right-4" asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="hover:text-yellow-600"
                  >
                    <Lightbulb />
                  </Button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Tips</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <PopoverContent className="w-auto">
            <h4 className="flex items-center gap-x-1 text-lg font-semibold leading-none">
              <Lightbulb className="text-yellow-600" /> Tips
            </h4>
            <div className="mt-4 flex flex-col gap-y-4 text-sm">
              <p>
                1. When investigate, if NG category/NG Location/NG Unit no/NG
                Part name not found, please ask{" "}
                <span className="font-semibold">G4 up PE2's members</span> for
                supporting add those new categories in{" "}
                <span className="font-semibold">Admin page</span>.
              </p>
              <div className="flex gap-x-2">
                <p>
                  2. For items returned{" "}
                  <span className="font-semibold">more than 1 time</span>, you
                  can click
                </p>
                <Badge
                  variant="destructive"
                  className="flex gap-x-1 font-medium"
                >
                  Return
                  <span className="font-semibold">02</span>
                  times
                </Badge>
                <p>
                  button for{" "}
                  <span className="font-semibold">history tracing</span>.
                </p>
              </div>
              <div className="flex gap-x-1">
                <p>
                  3. You can{" "}
                  <span className="font-semibold">quick refresh</span>
                </p>
                <p className="flex gap-x-2">
                  the whole page data by click <RotateCcw size={20} />
                  button next to the page heading name.
                </p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      )}
    </nav>
  );
}
