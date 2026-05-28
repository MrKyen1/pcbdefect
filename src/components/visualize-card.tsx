import React from "react";
import { Card } from "./ui/card";

export default function VisualizeCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Card className="flex h-[calc(100vh-15.2rem)] flex-col p-6">
      <div className="flex flex-1">{children}</div>
    </Card>
  );
}
