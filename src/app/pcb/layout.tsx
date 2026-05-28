"use client";

import NotLogin from "@/components/not-login";
import SideLink, { TSideLink } from "@/components/side-link";
import WrongDept from "@/components/wrong-dept";
import useStore from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";

const sideLinks: TSideLink[] = [
  // {
  //   name: "Visualization",
  //   route: "/pcb/visualization/",
  //   icon: "LineChart",
  // },
  {
    name: "ASSY Defect",
    route: "/pcb/adefect/",
    icon: "Bot",
  },
  {
    name: "PCB Defect",
    route: "/pcb/pdefect/",
    icon: "MemoryStick",
  },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  if (!userInfo) {
    return <NotLogin />;
  }

  if (!userInfo.dept.includes("PCB")) {
    return <WrongDept error="Only PCB's members can see this page." />;
  }

  return (
    <div className="flex flex-1">
      <SideLink sideLinks={sideLinks} type="PCB" />
      {children}
    </div>
  );
}
