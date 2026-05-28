import { useInvestigationItemsContext } from "@/lib/hooks";
import { TASSYType } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

export default function ASSYTypes() {
  return (
    <Tabs defaultValue={"All"}>
      <TabsList>
        <ASSYType type="All" />
        <ASSYType type="Normal" />
        <ASSYType type="Line out" />
      </TabsList>
    </Tabs>
    // <div className="flex gap-x-2">
    //   <ASSYType type="All" />
    //   <ASSYType type="Normal" />
    //   <ASSYType type="Line out" />
    // </div>
  );
}

function ASSYType({ type }: { type: TASSYType }) {
  const { isLoading, pageType, assyType, handleActiveASSYType } =
    useInvestigationItemsContext();
  return (
    <TabsTrigger
      onClick={() => handleActiveASSYType(type)}
      disabled={isLoading}
      value={type}
    >
      {type}
    </TabsTrigger>
    // <button
    //   className={`relative flex h-8 cursor-pointer items-center rounded-md px-2 text-white ${type === assyType && ""}`}
    //   onClick={() => handleActiveASSYType(type)}
    //   disabled={isLoading}
    // >
    //   <p
    //     className={cn("z-10", {
    //       "text-foreground": assyType === type,
    //     })}
    //   >
    //     {type}
    //   </p>
    //   {assyType === type && (
    //     <motion.div
    //       layoutId={`${pageType}_activeAssyTypes`}
    //       className="absolute left-0 top-0 h-full w-full rounded-md bg-accent"
    //     ></motion.div>
    //   )}
    // </button>
  );
}
