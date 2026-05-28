import { Button } from "./ui/button";
import { useInvestigationItemsContext } from "@/lib/hooks";
import { PCB_ASSY_STATUS, PCB_PCB_STATUS, PE2_STATUS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import ASSYItemInfo from "./assy-item-info";
import PCBItemInfo from "./pcb-item-info";

export default function SubmitButton() {
  const { pageType, type, activeItem } = useInvestigationItemsContext();

  if (pageType === "PE2") {
    if (
      activeItem?.Status === PE2_STATUS[1].value ||
      activeItem?.Status === PE2_STATUS[3].value
    ) {
      return (
        <ButtonSubmit>
          {activeItem.returnTimes > 2 ? "Discard" : "Investigate"}
        </ButtonSubmit>
      );
    }

    if (activeItem?.Status === PE2_STATUS[2].value) {
      return <ButtonSubmit>Revise</ButtonSubmit>;
    }
  }

  if (pageType === "PCB" && type === "ASSY Defect") {
    if (activeItem?.Status === PCB_ASSY_STATUS[1].value) {
      return (
        <ButtonSubmit isDisabled={activeItem.returnTimes > 2}>
          Repair
        </ButtonSubmit>
      );
    }
    if (activeItem?.Status === "Complete" && !activeItem.noReturnPCB) {
      return (
        <div className="flex items-center justify-end gap-x-1">
          <ASSYItemInfo type="Return" />
          {!activeItem?.PE2_receiveDate && <ButtonSubmit>Revise</ButtonSubmit>}
        </div>
      );
    }
  }

  if (pageType === "PCB" && type === "PCB Defect") {
    if (activeItem?.Status === PCB_PCB_STATUS[0].value) {
      return (
        <ButtonSubmit isDisabled={activeItem.returnTimes > 2}>
          Repair
        </ButtonSubmit>
      );
    }
    if (activeItem?.Status === "Complete" && !activeItem.noReturnPCB) {
      return (
        <div className="flex justify-end gap-x-1">
          <PCBItemInfo type="Return" />
          {!activeItem?.PE2_receiveDate && <ButtonSubmit>Revise</ButtonSubmit>}
        </div>
      );
    }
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

export function ButtonSubmit({
  className,
  variant,
  isDisabled,
  children,
}: {
  className?: string;
  variant?: TVariant;
  isDisabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-end">
      <Button
        type="submit"
        size="sm"
        variant={variant || "default"}
        disabled={isDisabled || false}
        className={cn(className)}
      >
        {children}
      </Button>
    </div>
  );
}
