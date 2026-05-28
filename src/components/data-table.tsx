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
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  // const [pagination, setPagination] = useState({
  //   pageIndex: 0, //initial page index
  //   pageSize: 10, //default page size
  // });
  const COLUMNS_LENGTH = columns.length;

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
        pageSize: 20,
      },
    },
  });

  return (
    <div>
      <div className="flex items-center gap-x-4 py-4">
        {table.getAllColumns().map((item) => (
          <Input
            key={item.id}
            placeholder={`Filter by ${item.id}...`}
            value={(table.getColumn(item.id)?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn(item.id)?.setFilterValue(event.target.value)
            }
          />
        ))}
      </div>
      <div className="relative">
        <Badge className="absolute -right-2 -top-2 z-20 bg-primary text-primary-foreground">
          {table.getFilteredRowModel().rows.length}
        </Badge>
      </div>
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
          </Table>
        </ScrollArea>

        {COLUMNS_LENGTH > 1 && (
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// "use client";

// import {
//   ColumnDef,
//   ColumnFiltersState,
//   getFilteredRowModel,
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
//   getPaginationRowModel,
// } from "@tanstack/react-table";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { useState } from "react";
// import { Input } from "./ui/input";
// import { ScrollArea } from "./ui/scroll-area";
// import { Badge } from "./ui/badge";
// import { Button } from "./ui/button";

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
// }

// export function DataTable<TData, TValue>({
//   columns,
//   data,
// }: DataTableProps<TData, TValue>) {
//   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
//   // const [pagination, setPagination] = useState({
//   //   pageIndex: 0, //initial page index
//   //   pageSize: 10, //default page size
//   // });
//   const COLUMNS_LENGTH = columns.length;

//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     onColumnFiltersChange: setColumnFilters,
//     getFilteredRowModel: getFilteredRowModel(),
//     getPaginationRowModel:
//       columns.length === 1 ? undefined : getPaginationRowModel(),
//     state: {
//       columnFilters,
//     },
//     initialState: {
//       pagination: {
//         pageIndex: 0,
//         pageSize: 20,
//       },
//     },
//   });

//   return (
//     <div>
//       <div className="flex items-center gap-x-4 py-4">
//         {table.getAllColumns().map((item) => (
//           <Input
//             key={item.id}
//             placeholder={`Filter by ${item.id}...`}
//             value={(table.getColumn(item.id)?.getFilterValue() as string) ?? ""}
//             onChange={(event) =>
//               table.getColumn(item.id)?.setFilterValue(event.target.value)
//             }
//           />
//         ))}
//       </div>
//       <div className="relative">
//         <Badge className="absolute -right-2 -top-2 z-10 bg-primary text-primary-foreground">
//           {table.getFilteredRowModel().rows.length}
//         </Badge>
//       </div>
//       <div className="overflow-hidden rounded-md">
//         <ScrollArea
//           className={`relative overflow-auto border ${COLUMNS_LENGTH === 1 ? "h-[calc(100vh-17rem)]" : "h-[calc(100vh-20rem)]"}`}
//           // style={{
//           //   maxHeight: `${COLUMNS_LENGTH === 1 ? "calc(100vh - 17rem)" : "calc(100vh - 20rem)"}`,
//           // }}
//         >
//           <Table
//           // className={`${COLUMNS_LENGTH > 1 && "h-[calc(100vh-20rem)]"} overflow-auto`}
//           >
//             <TableHeader className="stickyBorderBottom z-1 sticky top-0 bg-background">
//               {table.getHeaderGroups().map((headerGroup) => (
//                 <TableRow key={headerGroup.id}>
//                   {headerGroup.headers.map((header) => {
//                     return (
//                       <TableHead key={header.id}>
//                         {header.isPlaceholder
//                           ? null
//                           : flexRender(
//                               header.column.columnDef.header,
//                               header.getContext(),
//                             )}
//                       </TableHead>
//                     );
//                   })}
//                 </TableRow>
//               ))}
//             </TableHeader>
//             <TableBody className="bg-card">
//               {table.getRowModel().rows?.length ? (
//                 table.getRowModel().rows.map((row) => (
//                   <TableRow
//                     key={row.id}
//                     data-state={row.getIsSelected() && "selected"}
//                   >
//                     {row.getVisibleCells().map((cell) => (
//                       <TableCell key={cell.id}>
//                         {flexRender(
//                           cell.column.columnDef.cell,
//                           cell.getContext(),
//                         )}
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 ))
//               ) : (
//                 <TableRow>
//                   <TableCell
//                     colSpan={columns.length}
//                     className="h-24 text-center"
//                   >
//                     No results.
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </ScrollArea>

//         {COLUMNS_LENGTH > 1 && (
//           <div className="flex items-center justify-end space-x-2 py-4">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => table.previousPage()}
//               disabled={!table.getCanPreviousPage()}
//             >
//               Previous
//             </Button>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => table.nextPage()}
//               disabled={!table.getCanNextPage()}
//             >
//               Next
//             </Button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
