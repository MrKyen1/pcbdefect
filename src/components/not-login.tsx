import { DOMAIN_NAME } from "@/lib/constants";
import Image from "next/image";
import React from "react";
import { SignIn } from "./sign-in";

export default function NotLogin() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h2 className="flex items-center gap-x-4 text-2xl font-bold tracking-tight">
        Please <SignIn /> to continue.
      </h2>
      <Image
        src={`/${DOMAIN_NAME}/images/Enter OTP-cuate.svg`}
        alt="not-login"
        width={400}
        height={400}
      />
    </div>
  );
}
