"use client";

import Link from "next/link";
import React from "react";
import { TSideLink } from "./side-link";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { usePathname } from "next/navigation";

const adminLinks: TSideLink[] = [
  {
    name: "General",
    route: "/pe2/admin/",
  },
  {
    name: "NG List",
    route: "/pe2/admin/ng-list/",
  },
  {
    name: "NG Location",
    route: "/pe2/admin/ng-location/",
  },
];

export default function AdminNav() {
  const pathname = usePathname();

  const activeTab = pathname.toLowerCase().includes("ng-list")
    ? adminLinks[1].name
    : pathname.toLowerCase().includes("ng-location")
      ? adminLinks[2].name
      : adminLinks[0].name;

  // const { isLoadingLocation, isLoadingNGList } = useAdminContext();
  return (
    <Tabs value={activeTab}>
      <TabsList>
        {adminLinks.map((adminLink) => (
          <Link
            key={adminLink.route}
            href={adminLink.route}
            // className={cn({
            //   "opacity-30": isLoadingLocation || isLoadingNGList,
            // })}
          >
            <TabsTrigger value={adminLink.name}>{adminLink.name}</TabsTrigger>
          </Link>
        ))}
      </TabsList>
    </Tabs>
  );
}
