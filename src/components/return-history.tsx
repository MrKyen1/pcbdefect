import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Table, TableBody, TableCell, TableRow } from "./ui/table";
import { History } from "lucide-react";
import useStore, {
  useInvestigationItemsContext,
  useReturnInfo,
} from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";

const PCB_partHistoryCategories = [
  { label: "Return time", column: "returnTimes" },
  { label: "Unit no", column: "unitNo" },
  { label: "Unit", column: "Unit" },
  { label: "NG Station", column: "Station" },
  { label: "Fail code", column: "failCode" },
  { label: "Fail description", column: "failDescription" },
  { label: "Date happened", column: "dateHappen" },
  { label: "Cause category", column: "causeCategory" },
  { label: "Cause detail", column: "causeDetail" },
  { label: "NG Location", column: "NGLocation" },
  { label: "NG Part no", column: "NGPartNo" },
  { label: "NG Part name", column: "NGPartName" },
  { label: "Investigation date", column: "investigationDate" },
  { label: "Investigation PIC", column: "investigationPIC" },
  { label: "Responsible process", column: "responsibleProcess" },
  { label: "Repair result", column: "repairResult" },
  { label: "Repair date", column: "repairDate" },
];

const ASSY_partHistoryCategories = [
  { label: "Return time", column: "returnTimes" },
  { label: "Unit no", column: "unitNo" },
  { label: "Unit", column: "Unit" },
  { label: "NG Station", column: "Station" },
  { label: "Fail code", column: "failCode" },
  { label: "Fail description", column: "failDescription" },
  { label: "Machine serial", column: "machineSerial" },
  { label: "Date happened", column: "dateHappen" },
  { label: "LINE OUT investigation", column: "lineOut_investigationResult" },
  { label: "LINE OUT PE2 PIC", column: "lineOut_PE2PIC" },
  { label: "Cause category", column: "causeCategory" },
  { label: "Cause detail", column: "causeDetail" },
  { label: "NG Location", column: "NGLocation" },
  { label: "NG Part no", column: "NGPartNo" },
  { label: "NG Part name", column: "NGPartName" },
  { label: "Investigation date", column: "investigationDate" },
  { label: "Investigation PIC", column: "investigationPIC" },
  { label: "Responsible process", column: "responsibleProcess" },
  { label: "Repair result", column: "repairResult" },
  { label: "Repair date", column: "repairDate" },
];

export default function ReturnHistory() {
  const { activeItem, type } = useInvestigationItemsContext();
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const { returnInfo } = useReturnInfo({
    type,
    activeItem,
    factory: userInfo?.factory,
  });

  const categories =
    type === "ASSY Defect"
      ? ASSY_partHistoryCategories
      : PCB_partHistoryCategories;

  return (
    <Popover>
      <PopoverTrigger disabled={!returnInfo || returnInfo.length < 2}>
        <Badge variant="destructive" className="flex gap-x-1 font-medium">
          Return
          <span className="font-semibold">0{activeItem!.returnTimes}</span>
          {activeItem!.returnTimes! < 2 ? "time" : "times"}
        </Badge>
      </PopoverTrigger>
      <PopoverContent className="w-auto px-0">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="flex items-center gap-x-2 px-4 font-medium leading-none">
              <History size={20} />
              Return History
            </h4>
            <div>
              {returnInfo ? (
                <ScrollArea className="h-[30rem] w-fit px-4">
                  <Table>
                    <TableBody>
                      {categories.map((category) => (
                        <TableRow key={category.label}>
                          <TableCell className="text-muted-foreground">
                            {category.label}
                          </TableCell>
                          {returnInfo.map((info, index) => (
                            // @ts-ignore
                            <TableCell
                              // @ts-ignore
                              key={`${info[category.column]}_${index}`}
                            >
                              {/* @ts-ignore     */}
                              {info[category.column]}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              ) : (
                <p>Not available</p>
              )}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
