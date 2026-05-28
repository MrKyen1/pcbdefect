import { useInvestigationItemsContext } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "./ui/command";
import { Check, Filter } from "lucide-react";
import { useState } from "react";

export default function FilterStatus() {
  const [open, setOpen] = useState(false);

  const { isLoading, filterStatus, filterStatusList, handleFilterStatus } =
    useInvestigationItemsContext();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="h-8 justify-end border-none bg-accent"
          disabled={isLoading}
        >
          {filterStatus
            ? filterStatusList.find((status) => status.value === filterStatus)
                ?.label
            : "Select status..."}
          <Filter className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-fit p-0">
        <Command>
          <CommandInput placeholder="Search status..." />
          <CommandEmpty>No framework found.</CommandEmpty>
          <CommandGroup>
            {filterStatusList.map((status) => (
              <CommandItem
                key={status.value}
                value={status.value}
                onSelect={(currentValue) => {
                  handleFilterStatus(status.value);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    filterStatus === status.value ? "opacity-100" : "opacity-0",
                  )}
                />
                {status.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
