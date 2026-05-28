import { Skeleton } from "./ui/skeleton";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";

export default function ItemLoading() {
  return (
    <ScrollArea className="h-[calc(100vh-14.5rem)]">
      {Array.from({ length: 20 }).map((_, index) => (
        <section
          key={`itemLoading_${index}`}
          className="relative flex cursor-pointer justify-between border-b px-4 py-4"
        >
          <div className="flex items-center gap-x-4">
            <Skeleton className="h-full w-20"></Skeleton>
            <div className="flex flex-col gap-y-2">
              <div className="flex gap-x-2 font-semibold">
                <Skeleton className="h-3 w-[100px]" />
                <div>
                  <Separator orientation="vertical" />
                </div>
                <Skeleton className="w-[40px]" />
              </div>
              <Skeleton className="h-3 w-[160px]" />
            </div>
          </div>
          <div className="relative flex flex-col items-end">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="absolute top-5 h-4 w-[80px]" />
          </div>
        </section>
      ))}
    </ScrollArea>
  );
}
