import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { RotateCcw } from "lucide-react";
import ActionBar from "./action-bar";
import { useInvestigationItemsContext } from "@/lib/hooks";
import RefreshButton from "./refresh-button";

export default function HeaderPage() {
  const { type, handleResetInvestigationItems } =
    useInvestigationItemsContext();

  return (
    <section className="flex items-center gap-x-16">
      <div className="flex items-center gap-x-2">
        <h1 className="text-3xl font-bold tracking-tight">{type}</h1>
        <RefreshButton callback={handleResetInvestigationItems} />
      </div>
      <ActionBar />
    </section>
  );
}
