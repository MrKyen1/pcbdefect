import { Info } from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "./ui/table";
import { cn, dateFormat } from "@/lib/utils";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { useInvestigationItemsContext } from "@/lib/hooks";
import ReturnHistory from "./return-history";
import ItemContainer from "./item-container";

export default function ItemInformation() {
  const { activeItem, type } = useInvestigationItemsContext();

  return (
    <ItemContainer className="relative w-[26rem] flex-col 2xl:flex">
      <h2 className="\ flex h-[45px] items-center justify-between bg-yellow-100 px-4 text-xl dark:bg-yellow-700">
        <section className="flex items-center gap-x-2 font-semibold tracking-tight">
          <Info className="text-yellow-500" />
          <p className="text-yellow-700 dark:text-yellow-100">Part history</p>
        </section>
        {activeItem && <ReturnHistory />}
      </h2>

      {activeItem ? (
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="px-4">
            <Table className="mt-2">
              <TableBody>
                <TableRowInfo name="Status">
                  <Badge className="bg-primary">{activeItem.Status}</Badge>
                </TableRowInfo>
                <TableRowInfo name="ID">{activeItem.ID}</TableRowInfo>
                <TableRowInfo name="QR Code">{activeItem.QRCode}</TableRowInfo>
                <TableRowInfo name="Model">{activeItem.Model}</TableRowInfo>
                {type === "PCB Defect" && (
                  <TableRowInfo name="Cavity">{activeItem.Cavity}</TableRowInfo>
                )}
                <TableRowInfo name="Fail code">
                  {activeItem.failCode}
                </TableRowInfo>
                <TableRowInfo name="Fail description">
                  {activeItem.failDescription}
                </TableRowInfo>
                {type === "PCB Defect" && (
                  <TableRowInfo name="Tech's analyzation">
                    {activeItem.techAnalyzation}
                  </TableRowInfo>
                )}
                <TableRowInfo name="Unit no">{activeItem.unitNo}</TableRowInfo>
                <TableRowInfo name="Unit">{activeItem.Unit}</TableRowInfo>
                <TableRowInfo name="Station">{activeItem.Station}</TableRowInfo>
                <TableRowInfo name="Line">{activeItem.Line}</TableRowInfo>
                <TableRowInfo name="Date happened">
                  {dateFormat(activeItem.dateHappen)}
                </TableRowInfo>
                {type === "ASSY Defect" && (
                  <TableRowInfo name="Machine serial">
                    {activeItem.machineSerial}
                  </TableRowInfo>
                )}

                <TableRowInfo name="Input date">
                  {dateFormat(activeItem.inputDate)}
                </TableRowInfo>
                {type === "ASSY Defect" && (
                  <TableRowInfo name="Recheck PIC">
                    {activeItem.recheckPIC}
                  </TableRowInfo>
                )}
                <TableRowInfo name="PIC">{activeItem.PIC}</TableRowInfo>

                {type === "ASSY Defect" && (
                  <>
                    <TableRowInfo name="ASSY Investigation">
                      {activeItem.ASSY_Investigation}
                    </TableRowInfo>
                    <TableRowInfo name="LINE OUT investigation">
                      {activeItem.lineOut_investigationResult}
                    </TableRowInfo>
                    <TableRowInfo name="LINE OUT PE2 PIC">
                      {activeItem.lineOut_PE2PIC}
                    </TableRowInfo>
                  </>
                )}

                {type === "ASSY Defect" && (
                  <>
                    <TableRowInfo name="PCB receive PIC 1">
                      {activeItem.PCB_receivePIC_1}
                    </TableRowInfo>
                    <TableRowInfo name="PCB receive date 1">
                      {activeItem.PCB_receiveDate_1 &&
                        dateFormat(activeItem.PCB_receiveDate_1)}
                    </TableRowInfo>
                  </>
                )}
                <TableRowInfo name="PE2 receive date">
                  {activeItem.PE2_receiveDate &&
                    dateFormat(activeItem.PE2_receiveDate)}
                </TableRowInfo>
                <TableRowInfo name="PE2 receive PIC">
                  {activeItem.PE2_receivePIC}
                </TableRowInfo>
                <TableRowInfo name="Investigation PIC">
                  {activeItem.investigationPIC}
                </TableRowInfo>
                <TableRowInfo name="Investigation date">
                  {activeItem.investigationDate &&
                    dateFormat(activeItem.investigationDate)}
                </TableRowInfo>

                {type === "ASSY Defect" && (
                  <>
                    <TableRowInfo name="PCB receive PIC 2">
                      {activeItem.PCB_receivePIC_2}
                    </TableRowInfo>
                    <TableRowInfo name="PCB receive date 2">
                      {activeItem.PCB_receiveDate_2 &&
                        dateFormat(activeItem.PCB_receiveDate_2)}
                    </TableRowInfo>
                  </>
                )}

                {type === "PCB Defect" && (
                  <>
                    <TableRowInfo name="PCB receive Date">
                      {activeItem.PCB_receiveDate &&
                        dateFormat(activeItem.PCB_receiveDate)}
                    </TableRowInfo>
                    <TableRowInfo name="PCB receive PIC">
                      {activeItem.PCB_receivePIC}
                    </TableRowInfo>
                  </>
                )}

                <TableRowInfo name="Repair result">
                  {activeItem.repairResult}
                </TableRowInfo>
                <TableRowInfo name="Repair date">
                  {activeItem.repairDate && dateFormat(activeItem.repairDate)}
                </TableRowInfo>
              </TableBody>
            </Table>
          </div>
        </ScrollArea>
      ) : (
        <div className="flex flex-1 items-center justify-center text-base">
          No item selected.
        </div>
      )}
    </ItemContainer>
  );
}

export function TableRowInfo({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <TableRow>
      <TableCell className="w-[10rem] text-muted-foreground">{name}</TableCell>
      <TableCell
        className={cn({
          "font-semibold text-red-500": name === "Fail code",
        })}
      >
        {children}
      </TableCell>
    </TableRow>
  );
}
