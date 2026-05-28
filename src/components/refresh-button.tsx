import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { RotateCcw } from "lucide-react";

export default function RefreshButton({
  buttonSize,
  callback,
}: {
  buttonSize?: number;
  callback: () => void;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className="cursor-pointer rounded-md p-2 hover:bg-accent"
            onClick={callback}
          >
            <RotateCcw size={buttonSize ?? 20} />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Refresh data</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
