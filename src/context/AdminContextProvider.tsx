"use client";

import useStore, {
  useCauseCategory,
  useLine,
  useLocation,
  useNGList,
  useResponsibleProcess,
  useUnit,
  useUnitNo,
} from "@/lib/hooks";
import { TComboBox, TLocation, TNGList } from "@/lib/types";
import { useUserInfoStore } from "@/store/user-store";
import { createContext, useMemo } from "react";

type TAdminContex = {
  unitList: TComboBox[] | undefined;
  responsibleProcess: TComboBox[] | undefined;
  ASSY_causeCategory: TComboBox[] | undefined;
  PCB_causeCategory: TComboBox[] | undefined;
  ASSY_Line: TComboBox[] | undefined;
  PCB_Line: TComboBox[] | undefined;
  unitNoList: TComboBox[] | undefined;
  refresh: boolean;
  // Location: TLocation[] | undefined;
  // NGList: TNGList[] | undefined;
  // isLoadingLocation: boolean;
  // isLoadingNGList: boolean;
};

export const AdminContext = createContext<TAdminContex | null>(null);

export default function AdminContextProvider({
  children,
  refresh,
}: {
  children: React.ReactNode;
  refresh: boolean;
}) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const { unitList } = useUnit(
    "Setting",
    userInfo?.factory,
    "ASSY Defect",
    refresh,
  );
  const { responsibleProcess } = useResponsibleProcess(
    userInfo?.factory,
    refresh,
  );
  const { causeCategory: ASSY_causeCategory } = useCauseCategory(
    "ASSY Defect",
    userInfo?.factory,
    refresh,
  );
  const { causeCategory: PCB_causeCategory } = useCauseCategory(
    "PCB Defect",
    userInfo?.factory,
    refresh,
  );
  const { lineList: ASSY_Line } = useLine(
    "ASSY",
    userInfo?.factory,
    "ASSY Defect",
    refresh,
  );
  const { lineList: PCB_Line } = useLine(
    "PCB",
    userInfo?.factory,
    "PCB Defect",
    refresh,
  );
  const { unitNoList } = useUnitNo(userInfo?.factory, refresh);
  // const { isLoading: isLoadingLocation, Location } = useLocation(
  //   userInfo?.factory,
  //   offset,
  //   refresh,
  // );
  // const { isLoading: isLoadingNGList, NGList } = useNGList(
  //   userInfo?.factory,
  //   refresh,
  // );

  const contextValue = useMemo(
    () => ({
      unitList,
      responsibleProcess,
      ASSY_causeCategory,
      PCB_causeCategory,
      ASSY_Line,
      PCB_Line,
      unitNoList,
      refresh,
      // Location,
      // NGList,
      // isLoadingLocation,
      // isLoadingNGList,
    }),
    [
      unitList,
      responsibleProcess,
      ASSY_causeCategory,
      PCB_causeCategory,
      ASSY_Line,
      PCB_Line,
      unitNoList,
      refresh,
      // Location,
      // NGList,
      // isLoadingLocation,
      // isLoadingNGList,
    ],
  );

  return (
    <AdminContext.Provider value={contextValue}>
      {children}
    </AdminContext.Provider>
  );
}
