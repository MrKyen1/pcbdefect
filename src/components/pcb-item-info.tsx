import useStore, {
  useFailCode,
  useInvestigationItemsContext,
  useStation,
} from "@/lib/hooks";
import { DialogFooter } from "./ui/dialog";
import { CalendarIcon } from "lucide-react";
import { Button } from "./ui/button";
import { PCBInfoSchema, TInfoSubmit } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useMemo } from "react";
import InputForm from "./input-form";
import ComboboxForm from "./combobox-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn, dateFormat } from "@/lib/utils";
import { Calendar } from "./ui/calendar";
import { cavityList } from "@/lib/constants";
import { Label } from "./ui/label";
import ItemInfoDialog from "./item-info-dialog";
import { useUserInfoStore } from "@/store/user-store";

export default function PCBItemInfo({ type }: { type: TInfoSubmit }) {
  const {
    activeItem,
    pageType,
    unitList,
    unitNoList,
    lineList,
    modelList,
    handleAddPCB,
    handleRevisePCB,
    handleReturnPCB,
    handleDeletePCB,
  } = useInvestigationItemsContext();
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const defaultValues = useMemo(() => {
    return {
      ID:
        type === "Add"
          ? "Add item to get an ID..."
          : activeItem?.ID ?? "Add item to get an ID...",
      Model: type === "Add" ? "" : activeItem?.Model ?? "",
      Unit: type === "Add" ? "" : activeItem?.Unit ?? "",
      Line:
        type === "Add" ? "" : type === "Revise" ? activeItem?.Line ?? "" : "",
      QRCode: type === "Add" ? "" : activeItem?.QRCode ?? "",
      Station:
        type === "Add"
          ? ""
          : type === "Revise"
            ? activeItem?.Station ?? ""
            : "",
      failCode:
        type === "Add"
          ? ""
          : type === "Revise"
            ? activeItem?.failCode ?? ""
            : "",
      unitNo: type === "Add" ? "" : activeItem?.unitNo ?? "",
      Cavity:
        type === "Add" ? "" : type === "Revise" ? activeItem?.Cavity ?? "" : "",
      techAnalyzation:
        type === "Add"
          ? ""
          : type === "Revise"
            ? activeItem?.techAnalyzation ?? ""
            : "",
      failDescription:
        type === "Add"
          ? ""
          : type === "Revise"
            ? activeItem?.failDescription ?? ""
            : "",
      dateHappen:
        type === "Add"
          ? new Date()
          : type === "Revise"
            ? activeItem?.dateHappen
              ? new Date(activeItem.dateHappen)
              : new Date()
            : undefined,
    };
  }, [type, activeItem]);

  const form = useForm<z.infer<typeof PCBInfoSchema>>({
    resolver: zodResolver(PCBInfoSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset({
      ID: activeItem?.ID ?? "Add item to get an ID...",
      Model: activeItem?.Model ?? "",
      Unit: activeItem?.Unit ?? "",
      Line: type !== "Return" ? activeItem?.Line ?? "" : "",
      QRCode: activeItem?.QRCode ?? "",
      Station: type !== "Return" ? activeItem?.Station ?? "" : "",
      failCode: type !== "Return" ? activeItem?.failCode ?? "" : "",
      unitNo: activeItem?.unitNo ?? "",
      Cavity: type !== "Return" ? activeItem?.Cavity ?? "" : "",
      techAnalyzation:
        type !== "Return" ? activeItem?.techAnalyzation ?? "" : "",
      failDescription:
        type !== "Return" ? activeItem?.failDescription ?? "" : "",
      dateHappen:
        type !== "Return"
          ? activeItem?.dateHappen
            ? new Date(activeItem.dateHappen)
            : new Date()
          : undefined,
    });
  }, [activeItem, form, type]);

  const selectedModel = form.watch("Model");
  const selectedStation = form.watch("Station");
  const isUnitMainSelected = form.watch("Unit") === "Main";

  const { stationList } = useStation(
    pageType,
    selectedModel,
    userInfo?.factory,
  );
  const { failCodeList } = useFailCode(
    pageType,
    selectedModel,
    selectedStation,
    userInfo?.factory,
  );

  const handleRefresh = () => {
    form.reset(defaultValues);
  };

  const handleSelectModel = () => {
    form.setValue("Station", "");
    form.setValue("failCode", "");
  };

  const handleSelectStation = () => {
    form.setValue("failCode", "");
  };

  return (
    <ItemInfoDialog type={type} form={form} callback={handleRefresh}>
      <Form {...form}>
        <form className="space-y-4">
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Model"
              label="Model"
              items={modelList || []}
              maxHeight="20rem"
              disabled={type === "Return"}
              callback={handleSelectModel}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Station"
              label="Station"
              items={stationList || []}
              maxHeight="20rem"
              callback={handleSelectStation}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="failCode"
              label="Fail code"
              items={failCodeList || []}
              maxHeight="20rem"
            />
          </div>
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Unit"
              label="Unit"
              items={unitList || []}
              maxHeight="20rem"
              disabled={type === "Return"}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Line"
              label="Line"
              items={lineList || []}
              maxHeight="20rem"
            />
            <FormField
              control={form.control}
              name="dateHappen"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date happen</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-[26rem] pl-3 text-left font-normal 2xl:w-[20rem]",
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
          {isUnitMainSelected && (
            <InputForm
              control={form.control}
              name="QRCode"
              label="QR code (Optional)"
              placeholder="Enter QR code by QR code scan..."
              notTyping={true}
              disabled={type === "Return"}
            />
          )}
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="unitNo"
              label="Unit no (Optional)"
              items={unitNoList || []}
              maxHeight="20rem"
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Cavity"
              label="Cavity (Optional)"
              items={cavityList || []}
              maxHeight="20rem"
            />
            <InputForm
              control={form.control}
              name="failDescription"
              label="Fail description (Optional)"
              placeholder="Enter fail description..."
            />
          </div>
          <InputForm
            control={form.control}
            name="techAnalyzation"
            label="Tech analysis (Optional)"
            placeholder="Enter tech analysis..."
            width="100%"
          />

          <div className="absolute flex items-center gap-x-4">
            <Label>Item ID</Label>
            <p className="rounded-md border-2 border-dashed border-primary px-4 py-2 text-center">
              {form.watch("ID")}
            </p>
          </div>

          <DialogFooter>
            {type === "Add" && (
              <Button type="submit" onClick={form.handleSubmit(handleAddPCB)}>
                Add
              </Button>
            )}
            {type === "Revise" && (
              <div className="flex justify-center gap-x-4">
                {pageType === "PCB" && activeItem?.returnTimes === 1 && (
                  <Button
                    type="submit"
                    variant="destructive"
                    onClick={form.handleSubmit(handleDeletePCB)}
                  >
                    Delete
                  </Button>
                )}
                <Button
                  type="submit"
                  onClick={form.handleSubmit(handleRevisePCB)}
                >
                  Revise
                </Button>
              </div>
            )}
            {type === "Return" && (
              <Button
                type="submit"
                onClick={form.handleSubmit(handleReturnPCB)}
              >
                Return
              </Button>
            )}
          </DialogFooter>
        </form>
      </Form>
    </ItemInfoDialog>
  );
}
