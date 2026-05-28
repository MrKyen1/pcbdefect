import { useInvestigationItemsContext } from "@/lib/hooks";
import ASSYTypes from "./assy-types";
import FilterStatus from "./filter-status";
import ItemLoading from "./item-loading";
import { ScrollArea } from "./ui/scroll-area";
import { cn, dateFormat } from "@/lib/utils";
import { Separator } from "./ui/separator";
import PaginationControls from "./PaginationControls";
import ItemContainer from "./item-container";
import { Badge } from "./ui/badge";
import PCBItemInfo from "./pcb-item-info";
import { ASSY_STATUS, PCB_PCB_STATUS, PE2_STATUS } from "@/lib/constants";
import ASSYItemInfo from "./assy-item-info";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import ResponsiveDialog from "./item-information-dialog";
import { Button } from "./ui/button";

export default function ItemList() {
  const {
    needDiscard,
    pageType,
    type,
    isLoading,
    investigationItemsFilteredAndSliced,
    activeItem,
    handleActiveId,
    handleActiveNeedIFC,
  } = useInvestigationItemsContext();

  return (
    <ItemContainer className="flex-1">
      <div className="flex h-[45px] items-center justify-between border-b px-4 text-sm shadow-sm">
        <div className="flex h-full items-center gap-x-4">
          {type === "ASSY Defect" && (
            <div className="flex h-full items-center gap-x-4 py-2">
              <ASSYTypes />
            </div>
          )}
          <Button
            variant="outline"
            className={`${needDiscard ? "border-destructive" : ""}`}
            onClick={handleActiveNeedIFC}
          >
            IFC
          </Button>
        </div>
        <div className="flex items-center gap-x-4">
          {activeItem && (
            <section className="flex items-center gap-x-2">
              <ResponsiveDialog />
              <ResponsiveDialog type="information" />
            </section>
          )}
          <FilterStatus />
        </div>
      </div>
      {isLoading ? (
        <ItemLoading />
      ) : (
        <ScrollArea className="h-[calc(100vh-14.5rem)]">
          {investigationItemsFilteredAndSliced?.length === 0 && (
            <div className="relative flex h-[calc(100vh-14.5rem)] w-full items-center justify-center text-base">
              No item found.
            </div>
          )}
          {investigationItemsFilteredAndSliced?.map((item) => (
            <section
              key={item.ID}
              className={cn(
                "relative flex cursor-pointer justify-between border-b px-4 py-3 transition hover:bg-muted",
                {
                  "bg-active-background hover:bg-active-background":
                    item.ID === activeItem?.ID,
                },
              )}
              onClick={() => handleActiveId(item.ID)}
            >
              {item.ID === activeItem?.ID && (
                <div className="absolute left-0 top-0 h-full w-1 bg-primary transition"></div>
              )}

              <div className="flex items-center gap-x-4">
                <div
                  className={cn(
                    "relative flex h-full w-20 items-center justify-center rounded-md bg-accent transition",
                    {
                      "bg-primary text-primary-foreground":
                        item.ID === activeItem?.ID,
                    },
                  )}
                >
                  {item.ID}
                  {item.isLineOut && (
                    <p className="absolute -right-2 -top-2 rounded-full border bg-primary px-2 text-xs text-primary-foreground">
                      LO
                    </p>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-x-2 font-semibold">
                    {item.unitNo || "Unit no Not Found"}
                    <Separator orientation="vertical" className="h-4" />
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger className="text-red-500">
                          {item.failCode?.split(" - ")[0]}
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{item.failCode}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    {pageType === "ASSY" && item.machineSerial && (
                      <>
                        <Separator orientation="vertical" className="h-4" />
                        <span className="font-normal">
                          {item.machineSerial}
                        </span>
                      </>
                    )}
                    <Separator orientation="vertical" className="h-4" />
                    <p
                      className={cn(
                        "flex w-6 items-center justify-center rounded-full text-xs text-white",
                        {
                          "bg-green-500 dark:bg-green-700":
                            item.returnTimes === 1,
                          "bg-orange-500 dark:bg-orange-700":
                            item.returnTimes === 2,
                          "bg-destructive": item.returnTimes > 2,
                        },
                      )}
                    >
                      {item.returnTimes}
                    </p>
                    {pageType === "PCB" &&
                      type === "PCB Defect" &&
                      (item.Status === PCB_PCB_STATUS[0].value ||
                        item.Status === PE2_STATUS[0].value) && (
                        <PCBItemInfo type="Revise" />
                      )}

                    {pageType === "PCB" &&
                      type === "ASSY Defect" &&
                      item.Status === PE2_STATUS[0].value &&
                      item.returnTimes > 1 && <ASSYItemInfo type="Revise" />}

                    {pageType === "ASSY" &&
                      item.Status === ASSY_STATUS[0].value && (
                        <ASSYItemInfo type="Revise" />
                      )}
                  </div>
                  <div className="flex items-center gap-x-2 text-muted-foreground">
                    {item.Unit}
                    <Separator orientation="vertical" className="h-4" />
                    {item.Model}
                    <Separator orientation="vertical" className="h-4" />
                    {item.Station}
                    {pageType === "ASSY" && (
                      <>
                        <Separator orientation="vertical" className="h-4" />
                        {item.Line}
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="relative flex flex-col items-end">
                <Badge
                  variant="secondary"
                  className={cn("rounded-md font-medium", {
                    "bg-primary text-primary-foreground hover:bg-primary":
                      item.ID === activeItem?.ID,
                  })}
                >
                  {item.Status}
                </Badge>
                <p className="absolute top-7 text-xs text-muted-foreground">
                  {dateFormat(item.dateHappen!)}
                </p>
              </div>
            </section>
          ))}
        </ScrollArea>
      )}
      <PaginationControls />
    </ItemContainer>
  );
}
