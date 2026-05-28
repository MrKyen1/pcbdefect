"use client";

import { TComboBox, TInvestigationItem, TLocation } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";

export function Columns(types: string[]) {
  const TYPES_LENGTH = types.length;
  const columns: ColumnDef<TComboBox | TLocation | TInvestigationItem>[] =
    types.map((type) => ({
      accessorKey: TYPES_LENGTH === 1 ? "value" : type,
      header: type,
    }));

  return columns;
}
