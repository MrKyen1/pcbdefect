import { DOMAIN_NAME } from "@/lib/constants";
import Image from "next/image";
import React from "react";

export default function WrongDept({ error }: { error: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h2 className="text-2xl font-medium">{error}</h2>
      <Image
        src={`/${DOMAIN_NAME}/images/Do not enter sign-rafiki.svg`}
        alt="not-login"
        width={400}
        height={400}
      />
    </div>
  );
}
