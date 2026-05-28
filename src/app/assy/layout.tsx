"use client";

import NotLogin from "@/components/not-login";
import WrongDept from "@/components/wrong-dept";
import InvestigationContextProvider from "@/context/InvestigationItemsContextProvider";
import useStore from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";

export default function Layout({ children }: { children: React.ReactNode }) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  if (!userInfo) {
    return <NotLogin />;
  }

  if (!userInfo.dept.includes("ASSY")) {
    return <WrongDept error="Only ASSY's members can see this page." />;
  }

  return (
    <InvestigationContextProvider type="ASSY Defect" pageType="ASSY">
      {children}
    </InvestigationContextProvider>
  );
}
