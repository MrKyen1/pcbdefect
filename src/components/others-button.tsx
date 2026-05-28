import { Button } from "./ui/button";
import { useInvestigationItemsContext } from "@/lib/hooks";
import { PCB_ASSY_STATUS, PCB_PCB_STATUS, PE2_STATUS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import PCBItemInfo from "./pcb-item-info";
import ASSYItemInfo from "./assy-item-info";

export default function OthersButton() {
  const { pageType, type, activeItem } = useInvestigationItemsContext();

  if (pageType === "PE2" && activeItem?.Status === PE2_STATUS[0].value) {
    return (
      <div className="mr-8 mt-4 flex justify-end">
        <ButtonOthers>Receive</ButtonOthers>
      </div>
    );
  }

  if (pageType === "PCB" && type === "ASSY Defect") {
    if (activeItem?.Status === PCB_ASSY_STATUS[0].value) {
      return (
        <div className="mr-8 mt-4 flex justify-end">
          <ButtonOthers>Receive</ButtonOthers>
        </div>
      );
    }
    if (activeItem?.Status === PCB_ASSY_STATUS[1].value) {
      return (
        <div className="relative">
          <ButtonOthers
            className="absolute right-[6.5rem] top-4"
            variant="outline"
          >
            Transfer to PE2
          </ButtonOthers>
        </div>
      );
    }
    if (activeItem?.Status === PCB_ASSY_STATUS[2].value) {
      return (
        <div className="mr-8 mt-4 flex justify-end gap-x-1">
          <ASSYItemInfo type="Return" />
          <ButtonOthers>Receive</ButtonOthers>
        </div>
      );
    }
    // if (activeItem?.Status === PCB_ASSY_STATUS[3].value) {
    //   return (
    //     <div className="mr-8 mt-4 flex justify-end gap-x-2">
    //       <ASSYItemInfo type="Return" />
    //       <ButtonOthers>Complete</ButtonOthers>
    //     </div>
    //   );
    // }
  }

  if (pageType === "PCB" && type === "PCB Defect") {
    if (activeItem?.Status === PCB_PCB_STATUS[0].value) {
      return (
        <div className="relative">
          <ButtonOthers
            className="absolute right-[6.5rem] top-4"
            variant="outline"
          >
            Transfer to PE2
          </ButtonOthers>
        </div>
      );
    }
    if (activeItem?.Status === PCB_PCB_STATUS[1].value) {
      return (
        <div className="mr-8 mt-4 flex justify-end gap-x-1">
          <PCBItemInfo type="Return" />
          <ButtonOthers>Receive</ButtonOthers>
        </div>
      );
    }
    // if (activeItem?.Status === PCB_PCB_STATUS[2].value) {
    //   return (
    //     <div className="mr-8 mt-4 flex justify-end gap-x-2">
    //       <PCBItemInfo type="Return" />
    //       <ButtonOthers>Complete</ButtonOthers>
    //     </div>
    //   );
    // }
  }

  if (pageType === "ASSY" && activeItem?.Status === "Complete") {
    return (
      <div className="mr-8 mt-4 flex justify-end">
        <ASSYItemInfo type="Return" />
      </div>
    );
  }

  return null;
}

type TVariant =
  | "link"
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | null
  | undefined;

function ButtonOthers({
  className,
  variant,
  children,
}: {
  className?: string;
  variant?: TVariant;
  children: React.ReactNode;
}) {
  const { handleTriggerOtherButtons } = useInvestigationItemsContext();

  return (
    <Button
      type="submit"
      size="sm"
      variant={variant || "default"}
      className={cn(className)}
      onClick={handleTriggerOtherButtons}
    >
      {children}
    </Button>
  );
}
