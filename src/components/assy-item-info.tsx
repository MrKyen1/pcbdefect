import useStore, {
  useFailCode,
  useInvestigationItemsContext,
  useStation,
} from "@/lib/hooks";
import { DialogFooter } from "./ui/dialog";
import { CalendarIcon } from "lucide-react";
import { Button } from "./ui/button";
import { ASSYInfoSchema, TInfoSubmit } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useMemo } from "react";
import InputForm from "./input-form";
import ComboboxForm from "./combobox-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn, dateFormat } from "@/lib/utils";
import { Calendar } from "./ui/calendar";
import { Label } from "./ui/label";
import ItemInfoDialog from "./item-info-dialog";
import { Checkbox } from "./ui/checkbox";
import { itemTypeList } from "@/lib/constants";
import { useUserInfoStore } from "@/store/user-store";

export default function ASSYItemInfo({ type }: { type: TInfoSubmit }) {
  const {
    activeItem,
    pageType,
    unitList,
    unitNoList,
    lineList,
    modelList,
    handleAddASSY,
    handleReviseASSY,
    handleReturnASSY,
    handleDeleteASSY,
  } = useInvestigationItemsContext();
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const defaultValues = useMemo(
    () => ({
      ID:
        type === "Add"
          ? "Add item to get an ID..."
          : activeItem?.ID ?? "Add item to get an ID...",
      Unit: type === "Add" ? "" : activeItem?.Unit ?? "",
      Line:
        type === "Add"
          ? ""
          : type === "Revise" || pageType !== "ASSY"
            ? activeItem?.Line ?? ""
            : "",
      Station:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.Station
          : type === "Add"
            ? ""
            : type === "Revise"
              ? activeItem?.Station ?? ""
              : "",
      failCode:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.failCode
          : type === "Add"
            ? ""
            : type === "Revise"
              ? activeItem?.failCode ?? ""
              : "",
      unitNo: type === "Add" ? "" : activeItem?.unitNo ?? "",
      Model: type === "Add" ? "" : activeItem?.Model ?? "",
      machineSerial:
        pageType === "PCB"
          ? activeItem?.machineSerial
            ? activeItem?.machineSerial
            : "None"
          : type === "Revise"
            ? activeItem?.machineSerial
              ? activeItem?.machineSerial
              : "None"
            : type === "Add" && activeItem?.machineSerial
              ? activeItem?.machineSerial
              : "",
      recheckPIC:
        type === "Add"
          ? ""
          : type === "Revise" || pageType !== "ASSY"
            ? activeItem?.recheckPIC ?? ""
            : "",
      isLineOut: type === "Add" ? "Normal" : activeItem?.isLineOut ?? "Normal",
      lineOut_investigationResult:
        type === "Add" || !activeItem?.lineOut_investigationResult
          ? ""
          : activeItem?.lineOut_investigationResult ?? "",
      lineOut_PE2PIC:
        type === "Add" || !activeItem?.lineOut_investigationResult
          ? ""
          : activeItem?.lineOut_PE2PIC ?? "",
      failDescription:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.failDescription ?? ""
          : type === "Add"
            ? ""
            : type === "Revise"
              ? activeItem?.failDescription ?? ""
              : "",
      ASSY_Investigation:
        type === "Add"
          ? ""
          : type === "Revise" || pageType !== "ASSY"
            ? activeItem?.ASSY_Investigation ?? ""
            : "",
      noReturnPCB:
        type === "Add"
          ? false
          : type === "Revise" || pageType !== "ASSY"
            ? activeItem?.noReturnPCB ?? false
            : false,
      dateHappen:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.dateHappen
            ? new Date(activeItem.dateHappen)
            : new Date()
          : type === "Add"
            ? new Date()
            : type === "Revise"
              ? activeItem?.dateHappen
                ? new Date(activeItem.dateHappen)
                : new Date()
              : undefined,
    }),
    [type, activeItem, pageType],
  );

  const form = useForm<z.infer<typeof ASSYInfoSchema>>({
    resolver: zodResolver(ASSYInfoSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset({
      ID: activeItem?.ID ?? "Add item to get an ID...",
      Model: activeItem?.Model ?? "",
      Unit: activeItem?.Unit ?? "",
      Line:
        type !== "Return" || pageType !== "ASSY"
          ? activeItem?.Line ?? (pageType === "ASSY" ? "" : "Not found")
          : "",
      Station:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.Station
          : type !== "Return"
            ? activeItem?.Station && pageType === "ASSY"
              ? activeItem?.Station
              : ""
            : "",
      failCode:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.failCode
          : type !== "Return"
            ? activeItem?.failCode && pageType === "ASSY"
              ? activeItem?.failCode
              : ""
            : "",
      unitNo: activeItem?.unitNo ?? "",
      failDescription:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.failDescription ?? ""
          : type !== "Return"
            ? activeItem?.failDescription && pageType === "ASSY"
              ? activeItem?.failDescription
              : ""
            : "",
      machineSerial:
        pageType === "PCB"
          ? activeItem?.machineSerial
            ? activeItem?.machineSerial
            : "None"
          : type === "Revise"
            ? activeItem?.machineSerial
              ? activeItem?.machineSerial
              : "None"
            : type === "Add" && activeItem?.machineSerial
              ? activeItem?.machineSerial
              : "",
      recheckPIC:
        type !== "Return" || pageType !== "ASSY"
          ? activeItem?.recheckPIC ?? (pageType === "ASSY" ? "" : "Not found")
          : "",
      isLineOut: activeItem?.isLineOut ? "Line out" : "Normal",
      lineOut_investigationResult:
        type !== "Add" || activeItem?.lineOut_investigationResult
          ? activeItem?.lineOut_investigationResult ?? ""
          : "",
      lineOut_PE2PIC:
        type !== "Add" || activeItem?.lineOut_investigationResult
          ? activeItem?.lineOut_PE2PIC ?? ""
          : "",
      noReturnPCB:
        type !== "Return" || pageType !== "ASSY"
          ? activeItem?.noReturnPCB ?? false
          : false,
      ASSY_Investigation:
        type !== "Return" || pageType !== "ASSY"
          ? activeItem?.ASSY_Investigation ?? ""
          : "",
      dateHappen:
        pageType === "PCB" && type === "Revise"
          ? activeItem?.dateHappen
            ? new Date(activeItem.dateHappen)
            : new Date()
          : type !== "Return"
            ? activeItem?.dateHappen && pageType === "ASSY"
              ? new Date(activeItem?.dateHappen)
              : new Date()
            : undefined,
    });
  }, [activeItem, form, pageType, type]);

  const selectedModel = form.watch("Model");
  const selectedStation = form.watch("Station");
  const isLineOutSelected = form.watch("isLineOut") === "Line out";
  const isNoReturnPCBSelected = form.watch("noReturnPCB") === true;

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
    <ItemInfoDialog
      isToPCB={pageType === "ASSY"}
      type={type}
      form={form}
      callback={handleRefresh}
    >
      <Form {...form}>
        <form className="space-y-4">
          <ComboboxForm
            control={form.control}
            setValue={form.setValue}
            name="isLineOut"
            label="Item type"
            items={itemTypeList}
            maxHeight="20rem"
            disabled={pageType === "PCB"}
            width="20rem"
          />
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Model"
              label="Model"
              items={modelList || []}
              maxHeight="24rem"
              disabled={pageType === "PCB" || type === "Return"}
              width="20rem"
              callback={handleSelectModel}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Station"
              label="Station"
              items={stationList || []}
              maxHeight="24rem"
              width="20rem"
              callback={handleSelectStation}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="failCode"
              label="Fail code"
              items={failCodeList || []}
              maxHeight="24rem"
              width="20rem"
            />
          </div>
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Line"
              label="Line"
              items={lineList || []}
              maxHeight="20rem"
              disabled={pageType === "PCB"}
              width="20rem"
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Unit"
              label="Unit"
              items={unitList || []}
              maxHeight="20rem"
              disabled={pageType === "PCB" || type === "Return"}
              width="20rem"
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
                            "w-[20rem] pl-3 text-left font-normal",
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
          <div className="flex items-center gap-x-4">
            <InputForm
              control={form.control}
              name="machineSerial"
              label="Machine serial"
              placeholder="Enter machine serial..."
              disabled={pageType === "PCB"}
              width="20rem"
            />
            <InputForm
              control={form.control}
              name="failDescription"
              label="Fail description"
              placeholder="Enter fail description..."
              width="20rem"
            />
            <InputForm
              control={form.control}
              name="recheckPIC"
              label="Recheck PIC"
              placeholder="Enter recheck PIC's name..."
              disabled={pageType === "PCB"}
              width="20rem"
            />
          </div>
          <div className="flex items-center gap-x-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="unitNo"
              label="Unit no (Optional)"
              items={unitNoList || []}
              maxHeight="20rem"
              disabled={pageType === "PCB"}
              width="20rem"
            />
            {isLineOutSelected && (
              <InputForm
                control={form.control}
                name="lineOut_investigationResult"
                label="Investigation result"
                placeholder="Enter investigation result..."
                disabled={pageType === "PCB"}
                width="20rem"
              />
            )}
            {isLineOutSelected && (
              <InputForm
                control={form.control}
                name="lineOut_PE2PIC"
                label="PE2 PIC"
                placeholder="Enter PE2 PIC..."
                disabled={pageType === "PCB"}
                width="20rem"
              />
            )}
          </div>
          {pageType === "ASSY" && activeItem?.Status !== "Complete" && (
            <FormField
              control={form.control}
              name="noReturnPCB"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      <span className="text-red-500">NO</span> return PCB
                    </FormLabel>
                    <FormDescription>
                      Bạn tích vào đây khi không chuyển bản mạch sang PCB (ASSY
                      hủy/No problem). Sau đó hãy nhập kết quả investigate của
                      ASSY ở dưới nhé!
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />
          )}
          {isNoReturnPCBSelected && (
            <InputForm
              control={form.control}
              name="ASSY_Investigation"
              label="ASSY investigation result"
              placeholder="Enter ASSY investigation result..."
              width="100%"
            />
          )}
          <div className="absolute flex items-center gap-x-4">
            <Label>Item ID</Label>
            <p className="rounded-md border-2 border-dashed border-primary px-4 py-2 text-center">
              {form.watch("ID")}
            </p>
          </div>

          <DialogFooter>
            {type === "Add" && (
              <Button type="submit" onClick={form.handleSubmit(handleAddASSY)}>
                Add
              </Button>
            )}
            {type === "Revise" && (
              <div className="flex justify-center gap-x-4">
                {pageType === "ASSY" && activeItem?.returnTimes === 1 && (
                  <Button
                    type="submit"
                    variant="destructive"
                    onClick={form.handleSubmit(handleDeleteASSY)}
                  >
                    Delete
                  </Button>
                )}
                <Button
                  type="submit"
                  onClick={form.handleSubmit(handleReviseASSY)}
                >
                  Revise
                </Button>
              </div>
            )}
            {type === "Return" && (
              <Button
                type="submit"
                onClick={form.handleSubmit(handleReturnASSY)}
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
