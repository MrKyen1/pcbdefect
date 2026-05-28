"use client";

import NotLogin from "@/components/not-login";
import SideLink, { TSideLink } from "@/components/side-link";
import WrongDept from "@/components/wrong-dept";
import useStore from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";

const sideLinks: TSideLink[] = [
  // {
  //   name: "Visualization",
  //   route: "/pe2/visualization/",
  //   icon: "LineChart",
  // },
  {
    name: "ASSY Defect",
    route: "/pe2/adefect/",
    icon: "Bot",
  },
  {
    name: "PCB Defect",
    route: "/pe2/pdefect/",
    icon: "MemoryStick",
  },
  {
    name: "Admin",
    route: "/pe2/admin/",
    icon: "Wrench",
  },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  console.log("🚀 ~ Layout ~ userInfo:", userInfo);
  if (!userInfo) {
    return <NotLogin />;
  }

  if (!userInfo.dept.includes("PE2")) {
    return <WrongDept error="Only PE2's members can see this page." />;
  }

  return (
    <div className="flex flex-1">
      <SideLink sideLinks={sideLinks} type="PE2" />
      {children}
    </div>
  );
}
