"use client";

import { useExt } from "@/lib/hooks";
import { Separator } from "./ui/separator";
import Link from "next/link";

const codeList = [
  { Name: "Ms Thuy", Code: "154270" },
  { Name: "Mr Hai", Code: "132495" },
];

export default function Footer() {
  const { ExtList } = useExt(codeList);

  return (
    <footer className="mt-auto border-t bg-background/95 p-10 px-8 py-6">
      <div className="container flex justify-between">
        <div>
          <p className="font-semibold">Canon Viet Nam</p>
          <small className="text-muted-foreground">
            <div className="flex gap-x-2">
              Built by TL TIM
              <div>
                <Separator orientation="vertical" />
              </div>
              Engineering Division
            </div>
            <p>&copy; 2024 All rights reserved.</p>
          </small>
        </div>
        <div>
          <p className="font-semibold">Guideline</p>
          <small className="flex flex-col">
            <Link
              href={"/docs/guideline/guideline.pptx"}
              className="text-muted-foreground underline underline-offset-4"
            >
              Guideline.pptx
            </Link>
            <Link
              href={"/docs/guideline/guideline.xlsx"}
              className="text-muted-foreground underline underline-offset-4"
            >
              Guideline.xlsx
            </Link>
          </small>
        </div>
        <div className="flex flex-col">
          <h2 className="font-semibold">SUPPORT</h2>
          <small className="text-muted-foreground">
            {ExtList?.map((item) => (
              <SupportInfo
                key={item.Email}
                name={item.FullName}
                dept={item.Dept}
                tel={`6609 - ${item.Ext}`}
                email={item.Email}
              />
            ))}
          </small>
        </div>
      </div>
    </footer>
  );
}

function SupportInfo({
  name,
  dept,
  tel,
  email,
}: {
  name: string;
  dept: string;
  tel: string;
  email: string;
}) {
  return (
    <div className="flex gap-x-2">
      {name}
      <div>
        <Separator orientation="vertical" />
      </div>
      {dept}
      <div>
        <Separator orientation="vertical" />
      </div>
      {tel}
      <div>
        <Separator orientation="vertical" />
      </div>
      {email}
    </div>
  );
}
