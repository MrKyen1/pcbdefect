"use client";

import ItemInformation from "@/components/item-information";
import ItemInvestigation from "@/components/item-investigation";
import HeaderPage from "./header-page";
import ItemList from "./item-list";

export default function DefectReturn() {
  return (
    <main className="container flex max-w-none flex-col bg-slate-50 py-4 dark:bg-slate-900">
      <HeaderPage />
      <div className="mt-4 flex h-full gap-x-6 text-sm">
        <ItemList />
        <div className="hidden xl:flex">
          <ItemInvestigation />
        </div>
        <div className="hidden 2xl:flex">
          <ItemInformation />
        </div>
      </div>
    </main>
  );
}
