import { Info, ShieldPlus } from "lucide-react";
import { useOpenModal } from "@/lib/hooks";

import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import ItemInformation from "./item-information";
import ItemInvestigation from "./item-investigation";

export default function ResponsiveDialog({ type }: { type?: string }) {
  const { openModal, onModalChange } = useOpenModal();

  return (
    <Dialog open={openModal} onOpenChange={onModalChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`space-x-2 ${type === "information" ? "border-yellow-500 bg-yellow-100 dark:bg-yellow-700 2xl:hidden" : "border-green-500 bg-green-100 dark:bg-green-700 xl:hidden"}`}
        >
          {type === "information" ? (
            <Info className="text-yellow-500 dark:text-yellow-300" />
          ) : (
            <ShieldPlus className="text-green-500 dark:text-green-300" />
          )}
          {type === "information" ? (
            <span className="text-yellow-700 dark:text-yellow-100">
              Part history
            </span>
          ) : (
            <span className="text-green-700 dark:text-green-100">
              Investigation
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="w-fit max-w-none">
        {type === "information" ? <ItemInformation /> : <ItemInvestigation />}
      </DialogContent>
    </Dialog>
  );
}
