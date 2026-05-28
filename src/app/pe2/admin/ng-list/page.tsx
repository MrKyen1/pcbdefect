"use client";

import { Columns } from "@/components/column-unit";
import { DataTableNGList } from "@/components/data-table-NGList";

export default function AdminNGList() {
  const columnUnit = Columns([
    "Model",
    "Station",
    "failCode",
    "Phenomenon",
    "Process",
  ]);

  return <DataTableNGList columns={columnUnit} />;
}
