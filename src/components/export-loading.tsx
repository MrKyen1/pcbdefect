import React from "react";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Skeleton } from "./ui/skeleton";
import { useExportContext } from "@/lib/hooks";
import { Download, RotateCcw } from "lucide-react";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { Button } from "./ui/button";

export default function ExportLoading() {
  const { type, isLoadingQty } = useExportContext();
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-6">
          <Tabs value={type}>
            <TabsList>
              <TabsTrigger value="ASSY Defect" disabled={isLoadingQty}>
                ASSY Defect
              </TabsTrigger>
              <TabsTrigger value="PCB Defect" disabled={isLoadingQty}>
                PCB Defect
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-x-2">
            <div>
              <RotateCcw size={20} className="text-accent" />
            </div>
          </div>
        </div>
        <Button className="flex items-center gap-x-2" disabled>
          <Download size={16} /> Export
        </Button>
      </div>
      <ScrollArea
        className={`relative mt-2 h-[calc(100vh-20rem)] rounded-md border`}
      >
        {Array.from({ length: 20 }).map((_, index) => (
          <div
            key={`exportSkeletons_${index}`}
            className="flex gap-x-4 border-b p-4"
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <Skeleton
                key={`exportSkeletons_${index}`}
                className="h-4 flex-1"
              />
            ))}
          </div>
        ))}
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
