"use client";

import Link from "next/link";
import { SignIn } from "@/components/sign-in";
import { useUserInfoStore } from "@/store/user-store";
import useStore from "@/lib/hooks";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { Separator } from "@/components/ui/separator";
import SignOut from "./sign-out";
import { Cpu } from "lucide-react";
import { SignUp } from "./sign-up";
import HeaderLink from "./header-link";

export default function Header() {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-none items-center justify-between">
        <div className="flex items-center gap-x-10">
          {/* Home link */}
          <Link
            href="/"
            className="flex items-center gap-x-2 text-xl font-semibold"
          >
            <Cpu className="-mt-[2px]" color="#7dd3fc" />
            PCB Defect
          </Link>

          <HeaderLink />
        </div>

        {/* Sign in / Sign up / Sign out */}
        <section className="flex gap-x-2">
          {!userInfo ? (
            <>
              <SignIn />
              <SignUp />
              <div>
                <Separator orientation="vertical" />
              </div>
              <ThemeSwitch />
            </>
          ) : (
            <div className="flex items-center">
              <p className="mr-4 text-sm">
                Xin chao,{" "}
                <span className="font-semibold">{userInfo.fullName} 😊!</span>
              </p>
              <Separator orientation="vertical" className="mr-2" />
              <ThemeSwitch />
              <SignOut />
            </div>
          )}
        </section>
      </div>
    </header>
  );
}
