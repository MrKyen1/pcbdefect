import React from "react";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import useStore, { useExportContext } from "@/lib/hooks";
import { Button } from "./ui/button";
import { Download, RotateCcw } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export default function ExportCategory() {
  const {
    isLoadingExport,
    type,
    handleSelectType,
    handleRefresh,
    handleExport,
  } = useExportContext();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-4">
        <Tabs value={type}>
          <TabsList>
            <TabsTrigger
              value="ASSY Defect"
              onClick={() => handleSelectType("ASSY Defect")}
            >
              ASSY Defect
            </TabsTrigger>
            <TabsTrigger
              value="PCB Defect"
              onClick={() => handleSelectType("PCB Defect")}
            >
              PCB Defect
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  className="cursor-pointer rounded-md p-2 hover:bg-accent"
                  onClick={handleRefresh}
                >
                  <RotateCcw size={20} />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Refresh</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
      <Button
        disabled={isLoadingExport}
        onClick={handleExport}
        className="flex items-center gap-x-2"
      >
        {isLoadingExport && <div className="loader"></div>}
        <Download size={16} /> Export
      </Button>
    </div>
  );
}
