import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { FieldPath, FieldValues, UseControllerProps } from "react-hook-form";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "./ui/command";
import { useOpenModal } from "@/lib/hooks";
import { TComboBox } from "@/lib/types";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";

type TextInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  setValue: any;
  label: string;
  items: TComboBox[];
  width?: string;
  maxHeight: string;
  disabled?: boolean;
  callback?: (value: string | boolean) => void;
} & UseControllerProps<TFieldValues, TName>;

const DEFAULT_SHOW_QTY = 50;

export default function ComboboxForm<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  setValue,
  control,
  name,
  label,
  items,
  width,
  maxHeight,
  disabled,
  callback,
}: TextInputProps<TFieldValues, TName>) {
  const { openModal, setOpenModal } = useOpenModal();
  const [search, setSearch] = useState("");
  const searchItems =
    search === ""
      ? items.slice(0, DEFAULT_SHOW_QTY)
      : items.filter((item) =>
          item.label.toLowerCase().includes(search.toLowerCase()),
        );

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel className="font-medium">{label}</FormLabel>
          <Popover open={openModal} onOpenChange={setOpenModal}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn(
                    "w-[26rem] justify-between overflow-hidden text-ellipsis whitespace-nowrap font-normal disabled:bg-accent disabled:opacity-100 2xl:w-[20rem]",
                    !field.value && "text-muted-foreground",
                  )}
                  disabled={disabled ?? false}
                  style={{ width: `${width}` }}
                >
                  {/* {field.value
                    ? items.find((item) => {
                        return item.value === field.value;
                      })?.label
                    : `Select ${label}...`} */}
                  {field.value ? field.value : `Select ${label}`}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent
              className="-mt-2 w-[26rem] p-0 2xl:w-[20rem]"
              style={{ width: `${width}` }}
            >
              <Command loop>
                <CommandInput
                  placeholder={`Search ${label}...`}
                  value={search}
                  onValueChange={setSearch}
                />
                <CommandEmpty>Not found.</CommandEmpty>
                <ScrollArea style={{ maxHeight: maxHeight }}>
                  <CommandGroup>
                    {searchItems.map((item, index) => (
                      <CommandItem
                        value={item.label}
                        key={`${item.value}_${index}`}
                        onSelect={() => {
                          setValue(name, item.value);
                          if (callback) {
                            callback(item.value);
                          }
                          setOpenModal(false);
                        }}
                        className="flex"
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            item.value === field.value
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        <p className="flex-1">{item.label}</p>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </ScrollArea>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
