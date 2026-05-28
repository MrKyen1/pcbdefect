"use client";

import "./data-table.css";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { RESULTS_PER_PAGE } from "@/lib/constants";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel:
      columns.length === 1 ? undefined : getPaginationRowModel(),
    state: {
      columnFilters,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: RESULTS_PER_PAGE,
      },
    },
  });

  // useEffect(() => {
  //   (document.querySelector("#wrap-ref div") as HTMLElement).style.maxHeight =
  //     "calc(100vh - 20rem)";
  // }, []);

  return (
    <div className="mt-2 rounded-md">
      {/* <div id="wrap-ref" className="rounded-md border"> */}
      <ScrollArea
        className={`relative h-[calc(100vh-20rem)] rounded-md border`}
        // style={{
        //   maxHeight: `${COLUMNS_LENGTH === 1 ? "calc(100vh - 17rem)" : "calc(100vh - 20rem)"}`,
        // }}
      >
        <Table>
          <TableHeader className="stickyBorderBottom sticky top-0 z-10 bg-background">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      // className={`${
                      //   header.id === "ID" && "sticky left-0 bg-background"
                      // } ${
                      //   header.id === "Status" &&
                      //   "stickyBorderRight sticky left-[67px] bg-background"
                      // }`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={`${cell.id.includes("ID") && "font-semibold"} 
                      ${cell.id.includes("returnTimes") && "text-center"}
                      `}
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger className="max-w-72 overflow-hidden text-ellipsis whitespace-nowrap">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </TooltipTrigger>
                          <TooltipContent>
                            <div>
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )}
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {/* </div> */}
    </div>
  );
}
