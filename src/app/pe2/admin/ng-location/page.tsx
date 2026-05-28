"use client";

import { Columns } from "@/components/column-unit";
import { DataTableNGLocation } from "@/components/data-table-NGLocation";

export default function AdminNGLocation() {
  const columnUnit = Columns([
    "Model",
    "Unit",
    "Location",
    "partNo",
    "partName",
  ]);

  return <DataTableNGLocation columns={columnUnit} />;
}
