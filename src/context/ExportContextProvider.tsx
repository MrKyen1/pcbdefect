"use client";

import { Columns } from "@/components/column-unit";
import {
  EXPORT_ASSYColumns,
  EXPORT_ASSY_STATUS,
  EXPORT_PCBColumns,
  EXPORT_PCB_STATUS,
} from "@/lib/constants";
import useStore, {
  useInvestigationItemsExport,
  useModelExport,
  useUnitExport,
} from "@/lib/hooks";
import {
  TComboBox,
  TDefect,
  TExportFilterIndex,
  TInvestigationItem,
  TLocation,
  exportSchema,
} from "@/lib/types";
import {
  createExcel,
  exportExcel,
  getQueryInvestigationItemsExport,
  processedQueryDate,
  processedText,
} from "@/lib/utils";
import { useUserInfoStore } from "@/store/user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { createContext, useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type TExportContex = {
  form: any;
  type: TDefect;
  isLoadingExport: boolean;
  statusList: TComboBox[];
  unitList: TComboBox[] | undefined;
  modelList: TComboBox[] | undefined;
  currentPage: number;
  isLoading: boolean;
  isLoadingQty: boolean;
  investigationItemsExport: TInvestigationItem[] | undefined;
  investigationItemsExportQty: { totalQty: number }[] | undefined;
  columnUnit: ColumnDef<TComboBox | TLocation | TInvestigationItem>[];
  handleSelectType: (selectedType: TDefect) => void;
  handleSetPage: (type: "prev" | "next") => void;
  handleRefresh: () => void;
  handleSetFilterIndex: () => void;
  handleExport: () => Promise<void>;
  handleSelectModel: () => void;
  handleResetFilter: () => void;
};

export const ExportContext = createContext<TExportContex | null>(null);

export default function ExportContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);
  const [type, setType] = useState<TDefect>("ASSY Defect");
  const [currentPage, setCurrentPage] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [filterIndex, setFilterIndex] = useState<TExportFilterIndex>({
    ID: "",
    isLineOut: "",
    QRCode: "",
    Status: "",
    returnTimes: "",
    Model: "",
    Unit: "",
    dateHappen_From: "",
    dateHappen_To: "",
    PCB_receiveDate_1_From: "",
    PCB_receiveDate_1_To: "",
    PE2_receiveDate_From: "",
    PE2_receiveDate_To: "",
    investigationDate_From: "",
    investigationDate_To: "",
    PCB_receiveDate_2_From: "",
    PCB_receiveDate_2_To: "",
    machineSerial: "",
  });

  const form = useForm<z.infer<typeof exportSchema>>({
    resolver: zodResolver(exportSchema),
    defaultValues: {
      ID: "",
      returnTimes: "",
      machineSerial: "",
    },
  });

  const {
    isLoading,
    isLoadingQty,
    investigationItemsExport,
    investigationItemsExportQty,
  } = useInvestigationItemsExport({
    factory: userInfo?.factory,
    type,
    currentPage,
    refresh,
    filterIndex,
  });

  const { unitList } = useUnitExport(
    "Export",
    userInfo?.factory,
    form.watch("Model"),
    type,
  );
  const { modelList } = useModelExport(type, userInfo?.factory);
  const statusList =
    type === "ASSY Defect" ? EXPORT_ASSY_STATUS : EXPORT_PCB_STATUS;

  const columns =
    type === "ASSY Defect" ? EXPORT_ASSYColumns : EXPORT_PCBColumns;
  const columnUnit = Columns(columns);

  const handleSelectType = useCallback((selectedType: TDefect) => {
    setType(selectedType);
    setCurrentPage(0);
  }, []);

  const handleRefresh = useCallback(() => {
    setCurrentPage(0);
    setFilterIndex({
      ID: "",
      isLineOut: "",
      QRCode: "",
      Status: "",
      returnTimes: "",
      Model: "",
      Unit: "",
      dateHappen_From: "",
      dateHappen_To: "",
      PCB_receiveDate_1_From: "",
      PCB_receiveDate_1_To: "",
      PE2_receiveDate_From: "",
      PE2_receiveDate_To: "",
      investigationDate_From: "",
      investigationDate_To: "",
      PCB_receiveDate_2_From: "",
      PCB_receiveDate_2_To: "",
      machineSerial: "",
    });
    form.reset({
      ID: "",
      isLineOut: "",
      QRCode: "",
      Status: "",
      returnTimes: "",
      Model: "",
      Unit: "",
      dateHappen_From: undefined,
      dateHappen_To: undefined,
      PCB_receiveDate_1_From: undefined,
      PCB_receiveDate_1_To: undefined,
      PE2_receiveDate_From: undefined,
      PE2_receiveDate_To: undefined,
      investigationDate_From: undefined,
      investigationDate_To: undefined,
      PCB_receiveDate_2_From: undefined,
      PCB_receiveDate_2_To: undefined,
      machineSerial: "",
    });
    setRefresh((prev) => !prev);
  }, [form]);

  const handleResetFilter = useCallback(() => {
    form.reset({
      ID: "",
      isLineOut: "",
      QRCode: "",
      Status: "",
      returnTimes: "",
      Model: "",
      Unit: "",
      dateHappen_From: undefined,
      dateHappen_To: undefined,
      PCB_receiveDate_1_From: undefined,
      PCB_receiveDate_1_To: undefined,
      PE2_receiveDate_From: undefined,
      PE2_receiveDate_To: undefined,
      investigationDate_From: undefined,
      investigationDate_To: undefined,
      PCB_receiveDate_2_From: undefined,
      PCB_receiveDate_2_To: undefined,
      machineSerial: "",
    });
  }, [form]);

  const handleSetPage = useCallback((type: "prev" | "next") => {
    if (type === "prev") {
      setCurrentPage((prev) => prev - 1);
    }

    if (type === "next") {
      setCurrentPage((prev) => prev + 1);
    }
  }, []);

  const handleSetFilterIndex = useCallback(() => {
    setCurrentPage(0);
    setFilterIndex({
      ID: processedText(form.watch("ID") || ""),
      QRCode: processedText(form.watch("QRCode") || ""),
      isLineOut: processedText(form.watch("isLineOut") || ""),
      Status: processedText(form.watch("Status") || ""),
      returnTimes: processedText(form.watch("returnTimes") || ""),
      Model: processedText(form.watch("Model") || ""),
      Unit: processedText(form.watch("Unit") || ""),
      dateHappen_From: (form.watch("dateHappen_From")
        ? processedQueryDate(form.watch("dateHappen_From"))
        : ""
      ).toString(),
      dateHappen_To: (form.watch("dateHappen_To")
        ? processedQueryDate(form.watch("dateHappen_To"))
        : ""
      ).toString(),
      PCB_receiveDate_1_From: (form.watch("PCB_receiveDate_1_From")
        ? processedQueryDate(form.watch("PCB_receiveDate_1_From"))
        : ""
      ).toString(),
      PCB_receiveDate_1_To: (form.watch("PCB_receiveDate_1_To")
        ? processedQueryDate(form.watch("PCB_receiveDate_1_To"))
        : ""
      ).toString(),
      PE2_receiveDate_From: (form.watch("PE2_receiveDate_From")
        ? processedQueryDate(form.watch("PE2_receiveDate_From"))
        : ""
      ).toString(),
      PE2_receiveDate_To: (form.watch("PE2_receiveDate_To")
        ? processedQueryDate(form.watch("PE2_receiveDate_To"))
        : ""
      ).toString(),
      investigationDate_From: (form.watch("investigationDate_From")
        ? processedQueryDate(form.watch("investigationDate_From"))
        : ""
      ).toString(),
      investigationDate_To: (form.watch("investigationDate_To")
        ? processedQueryDate(form.watch("investigationDate_To"))
        : ""
      ).toString(),
      PCB_receiveDate_2_From: (form.watch("PCB_receiveDate_2_From")
        ? processedQueryDate(form.watch("PCB_receiveDate_2_From"))
        : ""
      ).toString(),
      PCB_receiveDate_2_To: (form.watch("PCB_receiveDate_2_To")
        ? processedQueryDate(form.watch("PCB_receiveDate_2_To"))
        : ""
      ).toString(),
      machineSerial: processedText(form.watch("machineSerial") || ""),
    });
  }, [form]);

  const handleExport = useCallback(async () => {
    const confirmExport = window.confirm("Are you sure to export?");

    if (!confirmExport) return;

    setIsLoadingExport(true);

    const fileName = `EXPORT_${userInfo?.factory}_${userInfo?.fullName}_${type}_${format(new Date(), "dd-MM-yyyy HH-mm-ss")}.xlsx`;
    const { queryExport: excelSQL } = getQueryInvestigationItemsExport({
      factory: userInfo?.factory,
      type,
      currentPage: 0,
      filterIndex,
    });

    // console.log("🚀 ~ handleExport ~ excelSQL:", excelSQL);

    const response_create = await createExcel({
      fileName,
      excelSQL,
    });

    if (response_create?.errCode !== 0) {
      toast.error("Failed!", {
        description: "Something wrong happen! Please contact TIM for support.",
        duration: 3000,
      });
      setIsLoadingExport(false);
      console.log("create: ", response_create);
      return;
    }

    const response_export = await exportExcel({
      fileName,
    });

    if (response_export?.errCode !== 0) {
      toast.error("Failed!", {
        description: "Something wrong happen! Please contact TIM for support.",
        duration: 3000,
      });
      console.log("export: ", response_export);
      return;
    }

    setIsLoadingExport(false);
  }, [type, filterIndex, userInfo?.factory, userInfo?.fullName]);

  const handleSelectModel = useCallback(() => {
    form.setValue("Unit", "");
  }, [form]);

  const contextValue = useMemo(
    () => ({
      form,
      type,
      isLoadingExport,
      statusList,
      unitList,
      modelList,
      currentPage,
      isLoading,
      isLoadingQty,
      investigationItemsExport,
      investigationItemsExportQty,
      columnUnit,
      handleSelectType,
      handleSetPage,
      handleRefresh,
      handleSetFilterIndex,
      handleExport,
      handleSelectModel,
      handleResetFilter,
    }),
    [
      form,
      type,
      isLoadingExport,
      statusList,
      unitList,
      modelList,
      currentPage,
      isLoading,
      isLoadingQty,
      investigationItemsExport,
      investigationItemsExportQty,
      columnUnit,
      handleSelectType,
      handleSetPage,
      handleRefresh,
      handleSetFilterIndex,
      handleExport,
      handleSelectModel,
      handleResetFilter,
    ],
  );

  return (
    <ExportContext.Provider value={contextValue}>
      {children}
    </ExportContext.Provider>
  );
}
