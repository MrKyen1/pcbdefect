import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useExportContext } from "@/lib/hooks";
import { CalendarIcon, SlidersHorizontal } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import InputForm from "./input-form";
import ComboboxForm from "./combobox-form";
import { itemTypeList } from "@/lib/constants";
import { cn, dateFormat } from "@/lib/utils";
import { Calendar } from "./ui/calendar";
import { Separator } from "./ui/separator";
import RefreshButton from "./refresh-button";

export function ExportFilter() {
  const {
    type,
    statusList,
    modelList,
    unitList,
    form,
    handleSetFilterIndex,
    handleSelectModel,
    handleResetFilter,
  } = useExportContext();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="link"
          size="icon"
          className="absolute left-[17rem] rounded-md transition hover:bg-accent"
        >
          <SlidersHorizontal />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-fit p-8">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-x-2 text-3xl font-bold tracking-tight">
            <SlidersHorizontal />
            Filter
            <RefreshButton callback={handleResetFilter} />
          </h2>
          <Button onClick={handleSetFilterIndex}>Search</Button>
        </div>
        <div className="mt-4">
          <Form {...form}>
            <form className="mt-2 flex gap-x-6">
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-x-4">
                  <InputForm
                    control={form.control}
                    name="ID"
                    label="ID"
                    placeholder="ID..."
                    type="number"
                    width="8rem"
                  />
                  {type === "ASSY Defect" && (
                    <ComboboxForm
                      control={form.control}
                      setValue={form.setValue}
                      name="isLineOut"
                      label="Item type"
                      items={itemTypeList}
                      maxHeight="12rem"
                      width="19rem"
                    />
                  )}
                  {type !== "ASSY Defect" && (
                    <InputForm
                      control={form.control}
                      name="QRCode"
                      label="QR Code"
                      placeholder="QR Code..."
                      width="19rem"
                    />
                  )}
                </div>
                <div className="flex items-center gap-x-4">
                  <ComboboxForm
                    control={form.control}
                    setValue={form.setValue}
                    name="Status"
                    label="Status"
                    items={statusList}
                    maxHeight="20rem"
                    width="18rem"
                  />
                  <InputForm
                    control={form.control}
                    name="returnTimes"
                    label="Return times"
                    placeholder="Return times..."
                    type="number"
                    width="9rem"
                  />
                </div>
                <ComboboxForm
                  control={form.control}
                  setValue={form.setValue}
                  name="Model"
                  label="Model"
                  items={modelList || []}
                  maxHeight="12rem"
                  width="28rem"
                  callback={handleSelectModel}
                />
                <ComboboxForm
                  control={form.control}
                  setValue={form.setValue}
                  name="Unit"
                  label="Unit"
                  items={unitList || []}
                  maxHeight="12rem"
                  width="28rem"
                />

                {type === "ASSY Defect" && (
                  <InputForm
                    control={form.control}
                    name="machineSerial"
                    label="Machine serial"
                    placeholder="Machine serial..."
                    width="28rem"
                  />
                )}
              </div>
              <div>
                <Separator orientation="vertical" />
              </div>
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-x-4">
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
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                {type === "ASSY Defect" && (
                  <div className="flex items-center gap-x-4">
                    <FormField
                      control={form.control}
                      name="PCB_receiveDate_1_From"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date PCB receive ASSY from</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-[13.5rem] pl-3 text-left font-normal",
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
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date > new Date() ||
                                  date < new Date("1900-01-01")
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
                      name="PCB_receiveDate_1_To"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date PCB receive ASSY to</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-[13.5rem] pl-3 text-left font-normal",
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
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date > new Date() ||
                                  date < new Date("1900-01-01")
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
                )}
                <div className="flex items-center gap-x-4">
                  <FormField
                    control={form.control}
                    name="PE2_receiveDate_From"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date PE2 receive from</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                    name="PE2_receiveDate_To"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date PE2 receive to</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                <div className="flex items-center gap-x-4">
                  <FormField
                    control={form.control}
                    name="investigationDate_From"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date investigation from</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                    name="investigationDate_To"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date investigation to</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                <div className="flex items-center gap-x-4">
                  <FormField
                    control={form.control}
                    name="PCB_receiveDate_2_From"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date PCB receive PE2 from</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
                    name="PCB_receiveDate_2_To"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date PCB receive PE2 to</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-[13.5rem] pl-3 text-left font-normal",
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
                                date > new Date() ||
                                date < new Date("1900-01-01")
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
              </div>
            </form>
          </Form>
        </div>
      </PopoverContent>
    </Popover>
  );
}
