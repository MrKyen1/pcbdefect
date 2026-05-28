import { CalendarIcon, ShieldPlus } from "lucide-react";
import { useEffect } from "react";
import { ScrollArea } from "./ui/scroll-area";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import ComboboxForm from "./combobox-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { investigationSchema } from "@/lib/types";
import InputForm from "./input-form";
import { z } from "zod";
import useStore, {
  useInvestigationItemsContext,
  useNGLocationList,
  useNGPartNameList,
  useNGPartNoList,
} from "@/lib/hooks";
import {
  PCB_ASSY_STATUS,
  PCB_PCB_STATUS,
  PE2_STATUS,
  defaultNone,
} from "@/lib/constants";
import ItemContainer from "./item-container";
import SubmitButton from "./submit-button";
import ReturnHistory from "./return-history";
import OthersButton from "./others-button";
import { useUserInfoStore } from "@/store/user-store";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { cn, dateFormat } from "@/lib/utils";
import { Separator } from "./ui/separator";

export default function ItemInvestigation() {
  const {
    activeItem,
    type,
    causeCategory,
    responsibleProcess,
    pageType,
    handleTriggerSubmitButtons,
  } = useInvestigationItemsContext();

  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const form = useForm<z.infer<typeof investigationSchema>>({
    resolver: zodResolver(investigationSchema),
    defaultValues: {
      causeDetail: "",
      Maker: "",
      NGLot: "",
    },
  });

  useEffect(() => {
    if (activeItem) {
      form.reset({
        repairResult: activeItem.repairResult ?? "",
        repairDate: activeItem.repairDate
          ? new Date(activeItem.repairDate)
          : undefined,
        causeCategory: activeItem.causeCategory ?? "",
        NGLocation: activeItem.NGLocation ?? "",
        responsibleProcess:
          activeItem.returnTimes > 2
            ? "PE2 (buy)"
            : activeItem.responsibleProcess ?? "",
        NGPartNo: activeItem.NGPartNo ?? "",
        NGPartName: activeItem.NGPartName ?? "",
        causeDetail: activeItem.causeDetail ?? "",
        slipNo: activeItem.slipNo ?? "",
        Maker: activeItem.Maker ?? "",
        NGLot: activeItem.NGLot ?? "",
        // NGImageFile: null,
      });
    }
  }, [activeItem, form]);

  const isNoProblem = form.watch("causeCategory") === "No problem";
  const selectedNGLocation = form.watch("NGLocation");
  const selectedNGPartNo = form.watch("NGPartNo");
  const isPE2Buy = form.watch("responsibleProcess")?.includes("PE2 (buy)");

  const { NGLocationList } = useNGLocationList({
    activeItem,
    factory: userInfo?.factory,
  });
  const { NGPartNoList } = useNGPartNoList({
    selectedNGLocation,
    activeItem,
    factory: userInfo?.factory,
  });
  const { NGPartNameList } = useNGPartNameList({
    selectedNGLocation,
    selectedNGPartNo,
    activeItem,
    factory: userInfo?.factory,
  });

  // const fileRef = form.register("NGImageFile");
  // const file = form.watch("NGImageFile");
  // const { imgPreviewSrc } = useFilePreview(file, activeItem);

  const handleSelectCauseCategory = () => {
    const noProblemSelected = form.watch("causeCategory") === "No problem";
    form.setValue("NGLocation", noProblemSelected ? "None" : "");
    form.setValue("NGPartNo", noProblemSelected ? "None" : "");
    form.setValue("NGPartName", noProblemSelected ? "None" : "");
    form.setValue("causeDetail", noProblemSelected ? "None" : "");
    // form.setValue("NGImageFile", null);
  };
  const handleSelectNGLocation = () => {
    form.setValue("NGPartNo", "");
    form.setValue("NGPartName", "");
  };
  const handleSelectNGPartNo = () => {
    form.setValue("NGPartName", "");
  };
  const handleSelectResponsibleProcess = () => {
    if (form.watch("responsibleProcess") !== "PE2 (buy)") {
      form.setValue("slipNo", "");
    } else {
      form.setValue("slipNo", activeItem?.slipNo ?? "");
    }
  };

  const isDisabled =
    (pageType === "PE2" &&
      activeItem?.Status !== PE2_STATUS[1].value &&
      activeItem?.Status !== PE2_STATUS[2].value &&
      activeItem?.Status !== PE2_STATUS[3].value) ||
    (pageType === "PCB" &&
      type === "ASSY Defect" &&
      ((activeItem?.Status !== PCB_ASSY_STATUS[1].value &&
        activeItem?.Status !== "Complete") ||
        (activeItem.Status === "Complete" && !!activeItem.PE2_receiveDate))) ||
    (pageType === "PCB" &&
      type === "PCB Defect" &&
      ((activeItem?.Status !== PCB_PCB_STATUS[0].value &&
        activeItem?.Status !== "Complete") ||
        (activeItem.Status === "Complete" && !!activeItem.PE2_receiveDate))) ||
    (pageType === "PCB" &&
      activeItem?.returnTimes &&
      activeItem.returnTimes > 2) ||
    pageType === "ASSY" ||
    !!activeItem?.noReturnPCB;

  return (
    <ItemContainer className="flex w-[30rem] flex-col 2xl:w-[24rem]">
      <h2 className="flex h-[45px] items-center justify-between bg-green-100 px-4 text-xl dark:bg-green-700 ">
        <div className="flex items-center gap-x-2 font-semibold tracking-tight">
          <ShieldPlus className="text-green-500" />
          <p className="text-green-700 dark:text-green-100">Investigation</p>
        </div>
        {activeItem && (
          <div className="flex items-center 2xl:hidden">
            <ReturnHistory />
          </div>
        )}
      </h2>

      {activeItem ? (
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <OthersButton />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleTriggerSubmitButtons)}
              className="space-y-4 px-8 py-4"
            >
              <SubmitButton />

              {activeItem.Status === "Complete" &&
                pageType === "PCB" &&
                !activeItem.noReturnPCB && (
                  <>
                    {/* <Separator /> */}
                    <ComboboxForm
                      control={form.control}
                      setValue={form.setValue}
                      name="repairResult"
                      label="Repair result"
                      items={[
                        { label: "OK", value: "OK" },
                        { label: "NG", value: "NG" },
                      ]}
                      maxHeight="20rem"
                    />
                    <FormField
                      control={form.control}
                      name="repairDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Repair date</FormLabel>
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
                    <Button
                      type="submit"
                      size="sm"
                      variant="destructive"
                      className="w-full"
                    >
                      Update repair information
                    </Button>
                    <Separator />
                  </>
                )}
              {activeItem?.isLineOut && (
                <p className="space-y-2 rounded-md bg-accent px-4 py-2 text-center font-medium">
                  {activeItem.lineOut_investigationResult ??
                    "Investigation not found!"}
                </p>
              )}
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="causeCategory"
                label="NG category"
                items={causeCategory || [defaultNone]}
                maxHeight="20rem"
                disabled={isDisabled}
                callback={handleSelectCauseCategory}
              />
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="NGLocation"
                label="NG location"
                items={NGLocationList || [defaultNone]}
                maxHeight="20rem"
                disabled={isDisabled || isNoProblem}
                callback={handleSelectNGLocation}
              />

              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="NGPartNo"
                label="NG Part no"
                items={NGPartNoList || [defaultNone]}
                disabled={isDisabled || isNoProblem}
                callback={handleSelectNGPartNo}
                maxHeight="18rem"
              />
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="NGPartName"
                label="NG Part name"
                items={NGPartNameList || [defaultNone]}
                disabled={isDisabled || isNoProblem}
                maxHeight="10rem"
              />
              <InputForm
                control={form.control}
                name="causeDetail"
                label="Cause detail"
                placeholder="Enter detail cause..."
                disabled={isDisabled || isNoProblem}
              />
              <ComboboxForm
                control={form.control}
                setValue={form.setValue}
                name="responsibleProcess"
                label="Responsible process"
                items={responsibleProcess!}
                disabled={isDisabled || activeItem.returnTimes > 2}
                maxHeight="12rem"
                callback={handleSelectResponsibleProcess}
              />
              {isPE2Buy && (
                <InputForm
                  control={form.control}
                  name="slipNo"
                  label="Slip no"
                  placeholder="Enter Slip no..."
                  disabled={isDisabled}
                />
              )}

              <InputForm
                control={form.control}
                name="Maker"
                label="Maker (Optional)"
                placeholder="Enter Maker (Optional)..."
                disabled={isDisabled}
              />
              <InputForm
                control={form.control}
                name="NGLot"
                label="NG lot (Optional)"
                placeholder="Enter NG lot (Optional)..."
                disabled={isDisabled}
              />

              {/* {type !== "PCB Defect" && (
                <div className="flex-1">
                  <Label htmlFor="NGImageFile" className="cursor-pointer">
                    {imgPreviewSrc ? (
                      <Image
                        src={imgPreviewSrc}
                        alt={activeItem.ID.toString()}
                        width={1}
                        height={1}
                        className="h-52 w-full rounded-md border-2 border-dashed object-contain"
                      />
                    ) : (
                      <div
                        className={cn(
                          "flex h-52 w-full flex-col items-center justify-center gap-y-2 rounded-md border-2 border-dashed",
                          {
                            "bg-accent": isDisabled || pageType === "PCB",
                          },
                        )}
                      >
                        <UploadCloud
                          size={30}
                          className="text-muted-foreground"
                        />
                        <h3 className="flex flex-col items-center font-normal text-muted-foreground">
                          <p className="font-semibold">
                            Upload image here (PE2 only)
                          </p>
                          <p className="mt-4 px-4 text-center text-sm">
                            Bridge / Solder condition / Cold solder / Mounting
                            condition / Broken / Dust / Forein material are{" "}
                            <span className="font-semibold text-red-500">
                              MUST
                            </span>
                          </p>
                        </h3>
                      </div>
                    )}
                  </Label>
                  <FormField
                    control={form.control}
                    name="NGImageFile"
                    render={({ field }) => {
                      return (
                        <FormItem className="hidden">
                          <FormControl>
                            <Input
                              id="NGImageFile"
                              type="file"
                              accept="image/*"
                              disabled={isDisabled || pageType !== "PE2"}
                              {...fileRef}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />
                </div>
              )} */}
            </form>
          </Form>
        </ScrollArea>
      ) : (
        <div className="flex flex-1 items-center justify-center text-base">
          No item selected.
        </div>
      )}
    </ItemContainer>
  );
}
