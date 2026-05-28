import { cn } from "@/lib/utils";

export default function ItemContainer({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border bg-card shadow",
        className,
      )}
    >
      {children}
    </div>
  );
}
