import ItemSearch from "./item-search";
import { Separator } from "./ui/separator";
import { useInvestigationItemsContext } from "@/lib/hooks";
import PCBItemInfo from "./pcb-item-info";
import ASSYItemInfo from "./assy-item-info";

export default function ActionBar() {
  const { pageType, type } = useInvestigationItemsContext();
  return (
    <div className="absolute right-8 flex items-center gap-x-4">
      {pageType === "ASSY" && (
        <>
          <ASSYItemInfo type="Add" />
          <div className="h-10">
            <Separator orientation="vertical" />
          </div>
        </>
      )}
      {pageType === "PCB" && type === "PCB Defect" && (
        <>
          <PCBItemInfo type="Add" />
          <div className="h-10">
            <Separator orientation="vertical" />
          </div>
        </>
      )}
      <ItemSearch />
    </div>
  );
}
