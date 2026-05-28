import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, RotateCcw } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import ComboboxForm from "./combobox-form";
import { cn, dateFormat } from "@/lib/utils";
import { Calendar } from "./ui/calendar";
import { TComboBox } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

import RefreshButton from "./refresh-button";
import { defectTypeList } from "@/lib/constants";

export default function VisualizeLocationFilter({
  title,
  form,
  unitList,
  modelList,
  failCodeList,
  setQty,
  handleResetForm,
  handleSelectModel,
  handleSelectUnit,
}: {
  title: string;
  form: any;
  unitList: TComboBox[] | undefined;
  modelList: TComboBox[] | undefined;
  failCodeList: TComboBox[] | undefined;
  setQty: React.Dispatch<React.SetStateAction<number>>;
  handleResetForm: () => void;
  handleSelectModel: () => void;
  handleSelectUnit: () => void;
}) {
  return (
    <section className="w-96 space-y-1.5 rounded-lg border bg-card p-6 shadow">
      <h2 className="flex items-center gap-x-2 text-2xl font-semibold leading-none tracking-tight">
        {title}
        <RefreshButton callback={handleResetForm} />
      </h2>
      <h3 className="text-muted-foreground">
        Please use the below filter for your visualization.
      </h3>

      <div className="mt-4">
        <Form {...form}>
          <form className="mt-2 space-y-6 py-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="type"
              label="Process"
              items={defectTypeList}
              maxHeight="20rem"
              width="20.9rem"
            />
            <div className="flex justify-between">
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="Model"
                label="Model"
                items={modelList || []}
                maxHeight="20rem"
                width="10rem"
                callback={handleSelectModel}
              />
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="Unit"
                label="Unit"
                items={unitList || []}
                maxHeight="20rem"
                width="10rem"
                callback={handleSelectUnit}
              />
            </div>
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="failCode"
              label="Fail code"
              items={failCodeList || []}
              maxHeight="20rem"
              width="20.9rem"
            />
            <div className="flex items-center justify-between">
              <FormField
                control={form.control}
                name="dateHappen_From"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date happen from</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-40 pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            {field.value ? (
                              dateFormat(field.value)
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          captionLayout="dropdown-buttons"
                          fromYear={2017}
                          toYear={new Date().getFullYear()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dateHappen_To"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date happen to</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-40 pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            {field.value ? (
                              dateFormat(field.value)
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          captionLayout="dropdown-buttons"
                          fromYear={2017}
                          toYear={new Date().getFullYear()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </form>
        </Form>
        <Tabs defaultValue="10">
          <TabsList className="flex justify-around">
            <TabsTrigger
              className="flex-1"
              value="10"
              onClick={() => setQty(10)}
            >
              Top 10
            </TabsTrigger>
            <TabsTrigger
              className="flex-1"
              value="20"
              onClick={() => setQty(20)}
            >
              Top 20
            </TabsTrigger>
            <TabsTrigger
              className="flex-1"
              value="30"
              onClick={() => setQty(30)}
            >
              Top 30
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </section>
  );
}
