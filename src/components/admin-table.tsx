import { DataTable } from "./data-table";
import { TComboBox, TInvestigationItem, TLocation, TNGList } from "@/lib/types";

export default function SettingTable<T>({
  columns,
  data,
}: {
  columns: any;
  data?:
    | TComboBox[]
    | TLocation[]
    | TNGList[]
    | TInvestigationItem[]
    | undefined;
}) {
  return (
    <div>
      {data && (
        // @ts-ignore
        <DataTable columns={columns} data={data} />
      )}
    </div>
  );
}
