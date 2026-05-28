"use client";

import AdminNav from "@/components/admin-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import WrongDept from "@/components/wrong-dept";
import AdminContextProvider from "@/context/AdminContextProvider";
import {
  TL_Location,
  TL_NGList,
  TL_SettingInvestigation,
  TS_Location,
  TS_NGList,
  TS_SettingInvestigation,
  comboBoxSplitCharacter,
} from "@/lib/constants";
import useStore from "@/lib/hooks";
import { createExcel, exportExcel, uploadExcel } from "@/lib/utils";
import { useUserInfoStore } from "@/store/user-store";
import { format } from "date-fns";
import { Download } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function Layout({ children }: { children: React.ReactNode }) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const activePathName = usePathname();

  if (userInfo && userInfo.levelGrade < 4) {
    return <WrongDept error="Only PE2's G4 up members can see this page." />;
  }

  const handleExportForm = async () => {
    setIsLoadingExport(true);
    const table = activePathName.includes("ng-location")
      ? userInfo?.factory === "TL"
        ? TL_Location
        : TS_Location
      : activePathName.includes("ng-list")
        ? userInfo?.factory === "TL"
          ? TL_NGList
          : TS_NGList
        : userInfo?.factory === "TL"
          ? TL_SettingInvestigation
          : TS_SettingInvestigation;

    const fileName = `${userInfo?.factory}_${userInfo?.fullName}_${table}_${format(new Date(), "dd-MM-yyyy HH-mm-ss")}.xlsx`;
    const excelSQL = `${
      activePathName.includes("ng-location")
        ? `select No, Model, Unit, Location, partNo, partName from ${
            userInfo?.factory === "TL" ? TL_Location : TS_Location
          } order by Model, Unit, Location, partNo, partName`
        : activePathName.includes("ng-list")
          ? `select id, Model, Station, failCode, Phenomenon, Process from ${
              userInfo?.factory === "TL" ? TL_NGList : TS_NGList
            } order by Model, Process, Station, failCode`
          : `SELECT a.value as Unit FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'Unit' & 
          SELECT a.value as responsibleProcess FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'responsibleProcess' & 
          SELECT a.value as ASSY_causeCategory FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'ASSY_causeCategory' & 
          SELECT a.value as PCB_causeCategory FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'PCB_causeCategory' & 
          SELECT a.value as ASSY_Line FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'ASSY_Line' & 
          SELECT a.value as PCB_Line FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'PCB_Line' & SELECT a.value as unitNo FROM ${userInfo?.factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} tb1 cross apply STRING_SPLIT(Value, '${comboBoxSplitCharacter}') a where Label = 'unitNo'`
    }`;

    const response_create = await createExcel({
      fileName,
      excelSQL,
    });

    if (response_create?.errCode !== 0) {
      toast.error("Failed!", {
        description: "Something wrong happen! Please contact TIM for support.",
        duration: 3000,
      });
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
  };

  const handleUpload = async () => {
    const files = (document.getElementById("file") as HTMLInputElement).files;

    if (files?.length === 0) {
      toast.error("Failed!", {
        description: "File cannot be empty.",
        duration: 3000,
      });
      return;
    }

    const confirmUpload = window.confirm(
      "Are you sure to upload this file? This action cannot be undone",
    );

    if (!confirmUpload) return;

    setIsLoading(true);

    const table = activePathName.includes("ng-location")
      ? userInfo?.factory === "TL"
        ? TL_Location
        : TS_Location
      : activePathName.includes("ng-list")
        ? userInfo?.factory === "TL"
          ? TL_NGList
          : TS_NGList
        : userInfo?.factory === "TL"
          ? TL_SettingInvestigation
          : TS_SettingInvestigation;

    const fileName = `${userInfo?.factory}_${userInfo?.fullName}_${table}_${format(new Date(), "dd-MM-yyyy HH-mm-ss")}.xlsx`;

    const response_upload = await uploadExcel({
      fileName,
      file: files![0],
      updateBy: userInfo?.fullName!,
      table: table,
    });

    if (response_upload?.errCode !== 0) {
      toast.error("Failed!", {
        description: "Something wrong happen! Please contact TIM for support.",
        duration: 3000,
      });
      setIsLoading(false);
      console.log("upload: ", response_upload);
      return;
    }

    setIsLoading(false);
    setRefresh((prev) => !prev);
    toast.success("Success!", {
      description: "Upload success 😊!",
    });
  };

  return (
    <AdminContextProvider refresh={refresh}>
      <div className="flex flex-1">
        <main className="container max-w-none py-4">
          <h1 className="text-3xl font-bold tracking-tight">Admin</h1>
          <section className="my-4 flex justify-between">
            <AdminNav />
            <div className="flex gap-x-4">
              <Input id="file" type="file" />
              <Button
                disabled={isLoading}
                onClick={handleUpload}
                className="flex items-center gap-x-2"
              >
                {isLoading && <div className="loader"></div>}
                Upload
              </Button>
              <Button
                variant="outline"
                className="space-x-2"
                onClick={handleExportForm}
              >
                {isLoadingExport && <div className="loader"></div>}
                <Download size={16} />
                <span>Export form</span>
              </Button>
            </div>
          </section>
          {children}
        </main>
      </div>
    </AdminContextProvider>
  );
}
