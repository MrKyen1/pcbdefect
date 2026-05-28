"use client";

import { Columns } from "@/components/column-unit";
import SettingTable from "@/components/admin-table";
import { useAdminContext } from "@/lib/hooks";

export default function Admin() {
  const {
    unitList,
    responsibleProcess,
    ASSY_causeCategory,
    PCB_causeCategory,
    ASSY_Line,
    PCB_Line,
    unitNoList,
  } = useAdminContext();

  const columnUnit = Columns(["Unit"]);
  const columnUnitNo = Columns(["Unit no"]);
  const columnASSYLine = Columns(["ASSY Line"]);
  const columnPCBLine = Columns(["PCB Line"]);
  const columnASSYCauseCategory = Columns(["ASSY cause category"]);
  const columnPCBCauseCategory = Columns(["PCB cause category"]);
  const columnResponsibleProcess = Columns(["Responsible process"]);

  return (
    <div className="flex justify-between gap-x-4">
      <SettingTable columns={columnUnit} data={unitList} />
      <SettingTable columns={columnUnitNo} data={unitNoList} />
      <SettingTable columns={columnASSYLine} data={ASSY_Line} />
      <SettingTable columns={columnPCBLine} data={PCB_Line} />
      <SettingTable
        columns={columnASSYCauseCategory}
        data={ASSY_causeCategory}
      />
      <SettingTable columns={columnPCBCauseCategory} data={PCB_causeCategory} />
      <SettingTable
        columns={columnResponsibleProcess}
        data={responsibleProcess}
      />
    </div>
  );
}
