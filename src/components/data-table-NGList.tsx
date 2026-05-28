"use client";

import "./data-table.css";
import {
  ColumnDef,
  ColumnFiltersState,
  getFilteredRowModel,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";

import { useAdminContext, useNGList } from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  //   data: TData[];
  paginationControl?: boolean;
}

export function DataTableNGList<TData, TValue>({
  columns,
  //   data,
  paginationControl = false,
}: DataTableProps<TData, TValue>) {
  const userInfo = useUserInfoStore((state) => state.userInfo);
  //   const [data, setData] = useState<any>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const { refresh } = useAdminContext();
  const [pagination, setPagination] = useState({
    pageIndex: 0, //initial page index
    pageSize: 20, //default page size
  });
  const [pageCount, setPageCount] = useState(-1);
  const [globalFilter, setGlobalFilter] = useState({
    model: "",
    station: "",
    failCode: "",
    phenomenon: "",
    process: "",
  });

  const COLUMNS_LENGTH = columns.length;

  const { isLoading, NGList: data } = useNGList(
    userInfo?.factory,
    pagination.pageIndex * 20,
    globalFilter,
    refresh,
  );

  //@ts-ignore
  const table = useReactTable({
    //@ts-ignore
    data,
    //@ts-ignore
    columns,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    manualPagination: true,
    getPaginationRowModel: getPaginationRowModel(),
    pageCount,
    state: {
      columnFilters,
      pagination,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
  });

  return (
    <div>
      <div className="flex items-center gap-x-4 py-4">
        {/* {table.getAllColumns().map((item) => (
          <Input
            key={item.id}
            placeholder={`Filter by ${item.id}...`}
            value={(table.getColumn(item.id)?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn(item.id)?.setFilterValue(event.target.value)
            }
          />
        ))} */}

        <Input
          placeholder={`Filter by Model...`}
          value={globalFilter.model}
          onChange={(event) => {
            setPagination((prev) => ({ ...prev, pageIndex: 0 }));
            setGlobalFilter((prev) => ({ ...prev, model: event.target.value }));
          }}
        />

        <Input
          placeholder={`Filter by Station...`}
          value={globalFilter.station}
          onChange={(event) => {
            setPagination((prev) => ({ ...prev, pageIndex: 0 }));
            setGlobalFilter((prev) => ({
              ...prev,
              station: event.target.value,
            }));
          }}
        />

        <Input
          placeholder={`Filter by failCode...`}
          value={globalFilter.failCode}
          onChange={(event) => {
            setPagination((prev) => ({ ...prev, pageIndex: 0 }));
            setGlobalFilter((prev) => ({
              ...prev,
              failCode: event.target.value,
            }));
          }}
        />

        <Input
          placeholder={`Filter by Phenomenon...`}
          value={globalFilter.phenomenon}
          onChange={(event) => {
            setPagination((prev) => ({ ...prev, pageIndex: 0 }));
            setGlobalFilter((prev) => ({
              ...prev,
              phenomenon: event.target.value,
            }));
          }}
        />

        <Input
          placeholder={`Filter by Process...`}
          value={globalFilter.process}
          onChange={(event) => {
            setPagination((prev) => ({ ...prev, pageIndex: 0 }));
            setGlobalFilter((prev) => ({
              ...prev,
              process: event.target.value,
            }));
          }}
        />
      </div>
      {/* <div className="relative">
        <Badge className="absolute -right-2 -top-2 z-20 bg-primary text-primary-foreground">
          {table.getFilteredRowModel().rows.length}
        </Badge>
      </div> */}
      <div>
        <ScrollArea
          className={`relative rounded-md border ${COLUMNS_LENGTH === 1 ? "h-[calc(100vh-17rem)]" : "h-[calc(100vh-20rem)]"}`}
          // style={{
          //   maxHeight: `${COLUMNS_LENGTH === 1 ? "calc(100vh - 17rem)" : "calc(100vh - 20rem)"}`,
          // }}
        >
          <Table
          // className={`${COLUMNS_LENGTH > 1 && "h-[calc(100vh-20rem)]"} overflow-auto`}
          >
            <TableHeader className="stickyBorderBottom sticky top-0 z-10 bg-background">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id}>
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
            {!isLoading && (
              <TableBody className="bg-card">
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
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
            )}
          </Table>
        </ScrollArea>

        {COLUMNS_LENGTH > 1 && (
          <div className="flex items-center justify-end space-x-2 py-4">
            {pagination.pageIndex > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage() || isLoading}
              >
                <ArrowLeft className="mr-2" size={18} />
                <span>Page {pagination.pageIndex}</span>
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage() || isLoading}
            >
              <span>Page {pagination.pageIndex + 2}</span>
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
