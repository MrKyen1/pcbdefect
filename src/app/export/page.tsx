"use client";

import { DataTable } from "@/components/data-table-export";
import ExportCategory from "@/components/export-category";
import { ExportFilter } from "@/components/export-filter";
import ExportLoading from "@/components/export-loading";
import ExportPagination from "@/components/export-pagination";
import { useExportContext } from "@/lib/hooks";

export default function Export() {
  const {
    isLoading,
    columnUnit,
    investigationItemsExport,
    investigationItemsExportQty,
  } = useExportContext();

  return (
    <main className="container p-8">
      <div className="flex-1 rounded-xl bg-card">
        <h1 className="text-2xl font-bold tracking-tight">
          <div className="text-3xl font-bold tracking-tight">
            Export Preview
          </div>
        </h1>
        <h3 className="mt-2 text-lg text-muted-foreground">
          Enter filter index below to get your required data before exporting!
        </h3>
        <div className="relative">
          <ExportFilter />
          {isLoading && <ExportLoading />}
          {!isLoading && (
            <div className="mt-8">
              <ExportCategory />
              <DataTable
                columns={columnUnit}
                data={investigationItemsExport || []}
              />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              {investigationItemsExportQty && (
                <p className="text-muted-foreground">
                  Total{" "}
                  <span className="font-semibold text-foreground">
                    {investigationItemsExportQty[0].totalQty}
                  </span>{" "}
                  items
                </p>
              )}
            </div>
            <ExportPagination />
          </div>
        </div>
      </div>
    </main>
  );
}
