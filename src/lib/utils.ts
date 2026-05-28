import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  ASSYInfoSchema,
  PCBInfoSchema,
  TCodeList,
  TComboBox,
  TCreateExcel,
  TDefect,
  TExportExcel,
  TExportFilterIndex,
  TFetchQuery,
  TInvestigationItem,
  TPage,
  TQueryArgs,
  investigationSchema,
} from "./types";
import {
  ASSY_STATUS,
  BASE_URL,
  DOCS_PATH_EXPORT,
  DOCS_PATH_IMAGE,
  DOCS_PATH_UPLOAD,
  PCB_ASSY_STATUS,
  PCB_PCB_STATUS,
  PE2_STATUS,
  RESULTS_PER_PAGE,
  TL_ASSY_Investigation,
  TL_ASSY_Investigation_L1,
  TL_ASSY_Investigation_L2,
  TL_PCB_Investigation,
  TL_PCB_Investigation_L1,
  TL_PCB_Investigation_L2,
  TL_VIEW_ASSY_Investigation,
  TL_VIEW_PCB_Investigation,
  TS_ASSY_Investigation,
  TS_ASSY_Investigation_L1,
  TS_ASSY_Investigation_L2,
  TS_PCB_Investigation,
  TS_PCB_Investigation_L1,
  TS_PCB_Investigation_L2,
  TS_VIEW_ASSY_Investigation,
  TS_VIEW_PCB_Investigation,
  UserInformationTable,
} from "./constants";
import { format, formatDate } from "date-fns";
import { z } from "zod";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function dateFormat(date: Date | string | undefined) {
  return date ? format(date, "dd/MM/yyyy") : "";
}

export function processedQueryDate(date: Date) {
  return formatDate(date, "yyyy/MM/dd");
}

export function processedText(text: string | Date) {
  return text.toString().replace(/'/g, "").replace(/"/g, "").trim();
}
export function processedQueryValue(text: string | Date | null | undefined) {
  return text ? `N'${processedText(text)}'` : null;
}

export function getCurrentDate() {
  return processedQueryDate(new Date());
}

export const fetchQuery = async ({ queryType, query, db }: TFetchQuery) => {
  const API_URL =
    queryType === "select"
      ? `${BASE_URL}/query/select`
      : `${BASE_URL}/query/execute`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      db: "pcbdefect" || db,
    }),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  const result = await response.json();

  return result;
};

export function getInvestigationTable({
  type,
  activeItem,
  factory,
}: {
  type: TDefect;
  activeItem: TInvestigationItem | null;
  factory: string;
}) {
  let updateTable = "";
  let targetTable = "";
  if (type === "ASSY Defect") {
    if (activeItem?.returnTimes === 1) {
      updateTable =
        factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1;
    } else {
      updateTable =
        factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2;
    }
    targetTable =
      factory === "TL" ? TL_ASSY_Investigation : TS_ASSY_Investigation;
  }
  if (type === "PCB Defect") {
    if (activeItem?.returnTimes === 1) {
      updateTable =
        factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1;
    } else {
      updateTable =
        factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2;
    }
    targetTable =
      factory === "TL" ? TL_PCB_Investigation : TS_PCB_Investigation;
  }
  return { updateTable, targetTable };
}

export function getDataSubmitButtons({
  form,
  type,
  activeItem,
  currentUser,
  factory,
  isUpdateRepair,
}: {
  form: z.infer<typeof investigationSchema>;
  type: TDefect;
  activeItem: TInvestigationItem | null;
  currentUser: string | null;
  factory: string;
  isUpdateRepair: boolean;
}) {
  const currentDate = getCurrentDate();
  const { updateTable, targetTable } = getInvestigationTable({
    type,
    activeItem,
    factory,
  });
  let Status = activeItem!.Status;

  // status = 'Wait PE2 investigate'
  if (activeItem?.Status === PE2_STATUS[1].value) {
    Status = PE2_STATUS[2].value;
  }
  // status = 'Wait PCB action'
  if (
    activeItem?.Status === PCB_ASSY_STATUS[1].value ||
    form.responsibleProcess === "PE2 (buy)"
  ) {
    //Note: PCB_ASSY_STATUS[1].value === PCB_PCB_STATUS[0].value
    Status = `Complete`;
  }

  // let NGImage: string | null = null;
  // if (form.NGImageFile) {
  //   const fileExtension = form.NGImageFile[0].name.split(".").pop();
  //   NGImage = `${activeItem?.ID}.${fileExtension}`;
  //   await uploadImage({
  //     fileName: NGImage,
  //     file: form.NGImageFile[0],
  //   });
  // }

  const finalUpdateQuery = !isUpdateRepair
    ? `update ${updateTable} set 
  causeCategory = ${processedQueryValue(form.causeCategory)}, 
  causeDetail = ${processedQueryValue(form.causeDetail)}, 
  NGLocation = ${processedQueryValue(form.NGLocation)}, 
  NGPartNo = ${processedQueryValue(form.NGPartNo)}, 
  NGPartName = ${processedQueryValue(form.NGPartName)}, 
  responsibleProcess = ${processedQueryValue(form.responsibleProcess)}, 
  Maker = ${processedQueryValue(form.Maker)}, 
  NGLot = ${processedQueryValue(form.NGLot)}, 
  slipNo = ${processedQueryValue(form.slipNo)}, 
  investigationDate = ${processedQueryValue(currentDate)}, 
  investigationPIC = ${processedQueryValue(currentUser)}, 
  Status = ${processedQueryValue(Status)}
  where ID = ${activeItem!.ID} and returnTimes = ${activeItem!.returnTimes}`
    : `update ${updateTable} set 
  repairResult = ${processedQueryValue(form.repairResult)},
  repairDate = ${form.repairDate ? processedQueryValue(processedQueryDate(form.repairDate)) : null} 
  where ID = ${activeItem!.ID} and returnTimes = ${activeItem!.returnTimes}`;

  const insertQuery = `insert into ${targetTable} select * from ${updateTable} where id = ${activeItem!.ID} and returnTimes = ${activeItem!.returnTimes}`;

  // ${Status === "Complete" || activeItem?.Status === "Complete" ? `, repairDate = ${processedQueryValue(currentDate)}, repairResult = 'OK'` : ""}
  // ${NGImage ? `, NGImage = ${processedQueryValue(NGImage)}` : ""}

  const updateData: TInvestigationItem = !isUpdateRepair
    ? {
        ...activeItem!,
        causeCategory: form.causeCategory,
        NGLocation: form.NGLocation,
        NGPartNo: form.NGPartNo,
        NGPartName: form.NGPartName,
        causeDetail: form.causeDetail,
        responsibleProcess: form.responsibleProcess,
        Maker: form.Maker,
        NGLot: form.NGLot,
        slipNo: form.slipNo,
        // NGImage,
        investigationPIC: currentUser ?? null,
        investigationDate: currentDate,

        // repairDate:
        //   Status === "Complete" || activeItem?.Status === "Complete"
        //     ? currentDate
        //     : activeItem!.repairDate,
        // repairResult:
        //   Status === "Complete" || activeItem?.Status === "Complete"
        //     ? "OK"
        //     : activeItem!.repairResult,
        Status,
      }
    : {
        ...activeItem!,
        repairResult: form.repairResult,
        repairDate: form.repairDate ? form.repairDate.toString() : null,
      };

  return { finalUpdateQuery, updateData, insertQuery };
}
export function getDataOtherButtons({
  type,
  pageType,
  currentUser,
  activeItem,
  factory,
}: {
  type: TDefect;
  pageType: TPage;
  currentUser: string | null;
  activeItem: TInvestigationItem | null;
  factory: string;
}) {
  let updateQuery = "";
  let updateData: TInvestigationItem = { ...activeItem! };
  const currentDate = getCurrentDate();

  if (pageType === "PE2" && activeItem?.Status === PE2_STATUS[0].value) {
    updateQuery = `set Status = ${activeItem.returnTimes < 3 ? processedQueryValue(PE2_STATUS[1].value) : processedQueryValue(PE2_STATUS[3].value)}, PE2_receiveDate = ${processedQueryValue(currentDate)}, PE2_receivePIC = ${processedQueryValue(currentUser)}`;
    updateData = {
      ...activeItem,
      Status:
        activeItem.returnTimes < 3 ? PE2_STATUS[1].value : PE2_STATUS[3].value,
      PE2_receiveDate: currentDate,
      PE2_receivePIC: currentUser,
    };
  }

  if (pageType === "PCB" && type === "ASSY Defect") {
    // status = 'Wait PCB receive from ASSY'
    if (activeItem?.Status === PCB_ASSY_STATUS[0].value) {
      updateQuery = `set Status = ${processedQueryValue(PCB_ASSY_STATUS[1].value)}, PCB_receiveDate_1 = ${processedQueryValue(currentDate)}, PCB_receivePIC_1 = ${processedQueryValue(currentUser)}`;
      updateData = {
        ...activeItem,
        Status: PCB_ASSY_STATUS[1].value,
        PCB_receiveDate_1: currentDate,
        PCB_receivePIC_1: currentUser,
      };
    }
    // status = 'Wait PCB action'
    if (activeItem?.Status === PCB_ASSY_STATUS[1].value) {
      updateQuery = `set Status = ${processedQueryValue(PE2_STATUS[0].value)}`;
      updateData = {
        ...activeItem,
        Status: PE2_STATUS[0].value,
      };
    }
    // status = 'Wait PCB receive from PE2'
    if (activeItem?.Status === PCB_ASSY_STATUS[2].value) {
      updateQuery = `set Status = 'Complete', PCB_receiveDate_2 = ${processedQueryValue(currentDate)}, PCB_receivePIC_2 = ${processedQueryValue(currentUser)}`;
      updateData = {
        ...activeItem,
        Status: "Complete",
        PCB_receiveDate_2: currentDate,
        PCB_receivePIC_2: currentUser,
      };
    }
    // status = 'Wait PCB repair"
    // if (activeItem?.Status === PCB_ASSY_STATUS[3].value) {
    //   updateQuery = `set Status = 'Complete', repairResult = 'OK', repairDate = ${processedQueryValue(currentDate)}`;
    //   updateData = {
    //     ...activeItem,
    //     Status: "Complete",
    //     repairResult: "OK",
    //     repairDate: currentDate,
    //   };
    // }
  }

  if (pageType === "PCB" && type === "PCB Defect") {
    // status = 'Wait PCB action'
    if (activeItem?.Status === PCB_PCB_STATUS[0].value) {
      updateQuery = `set Status = ${processedQueryValue(PE2_STATUS[0].value)}`;
      updateData = {
        ...activeItem,
        Status: PE2_STATUS[0].value,
      };
    }
    // status = 'Wait PCB receive from PE2'
    if (activeItem?.Status === PCB_PCB_STATUS[1].value) {
      updateQuery = `set Status = 'Complete', PCB_receiveDate = ${processedQueryValue(currentDate)}, PCB_receivePIC = ${processedQueryValue(currentUser)}`;
      updateData = {
        ...activeItem,
        Status: "Complete",
        PCB_receiveDate: currentDate,
        PCB_receivePIC: currentUser,
      };
    }
    // status = 'Wait PCB repair"
    // if (activeItem?.Status === PCB_PCB_STATUS[2].value) {
    //   updateQuery = `set Status = 'Complete', repairResult = 'OK', repairDate = ${processedQueryValue(currentDate)}`;
    //   updateData = {
    //     ...activeItem,
    //     Status: "Complete",
    //     repairResult: "OK",
    //     repairDate: currentDate,
    //   };
    // }
  }

  const { updateTable } = getInvestigationTable({ type, activeItem, factory });
  const finalUpdateQuery = `update ${updateTable} ${updateQuery} where ID = ${activeItem!.ID} and returnTimes = ${activeItem!.returnTimes}`;

  return { finalUpdateQuery, updateData };
}

export function getQueryInvestigationItems({
  pageType,
  type,
  assyType,
  searchForm,
  factory,
}: TQueryArgs) {
  const statusCondition = getStatusCondition({
    pageType,
    type,
    searchForm,
  });

  let targetTable =
    factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation;
  let assyTypeCondition = "";

  if (pageType === "PE2" && type === "PCB Defect") {
    targetTable =
      factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation;
  }

  if (pageType === "PCB" && type === "PCB Defect") {
    targetTable =
      factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation;
  }

  if (type === "ASSY Defect") {
    if (assyType === "Normal") {
      assyTypeCondition = "(isLineOut is null or isLineOut != 1) and";
    } else if (assyType === "Line out") {
      assyTypeCondition = "isLineOut = 1 and";
    }
  }

  const searchCondition = `(ID = '${searchForm.ID}' or '${searchForm.ID}' = '') and (QRCode like '%${searchForm.QRCode}%' or '${searchForm.QRCode}' = '') and (Model = '${searchForm.Model}' or '${searchForm.Model}' = '') and (unitNo like '%${searchForm.unitNo}%' or '${searchForm.unitNo}' = '') and (failCode = '${searchForm.failCode.includes("F") ? searchForm.failCode : `${searchForm.failCode}F`}' or '${searchForm.failCode}' = '') and Status not like '%delete%' ${searchForm.isSearch ? `and returnTimes = (select top 1 returnTimes from ${targetTable} b where a.ID = b.ID order by returnTimes desc)` : ""}`;

  const query = `select * from ${targetTable} a where ${assyTypeCondition} ${statusCondition} ${searchCondition} order by ID desc`;

  return query;
}
function getStatusCondition({
  pageType,
  type,
  searchForm,
}: Omit<TQueryArgs, "assyType" | "factory">) {
  let statusCondition = "";

  if (!searchForm.isSearch) {
    let statusList: TComboBox[] = [];
    if (pageType === "PE2") {
      statusList = PE2_STATUS;
    } else if (pageType === "ASSY") {
      statusList = ASSY_STATUS;
    } else if (pageType === "PCB") {
      if (type === "ASSY Defect") {
        statusList = PCB_ASSY_STATUS;
      } else {
        statusList = PCB_PCB_STATUS;
      }
    }

    const STATUS_LENGTH = statusList.length;
    statusCondition = "(";
    statusList.map((status, index) => {
      statusCondition += `Status like '%${status.value}%' ${index < STATUS_LENGTH - 1 ? "or " : ""}`;
    });
    statusCondition += ") and";
  }
  return statusCondition;
}

export function getQueryInvestigationItemsExport({
  factory,
  type,
  currentPage,
  filterIndex,
}: {
  factory: string | undefined;
  type: TDefect;
  currentPage: number;
  filterIndex: TExportFilterIndex;
}) {
  const currentDate = getCurrentDate();

  const IDCondition = `and (ID = '${filterIndex.ID}' or '${filterIndex.ID}' = '')`;
  const isLineOutCondition = `${filterIndex.isLineOut ? `${filterIndex.isLineOut === "Normal" ? "and (isLineOut is null or isLineOut != 1)" : "and isLineOut = 1"}` : ""}`;
  const statusCondition = `and (Status = '${filterIndex.Status}' or '${filterIndex.Status}' = '')`;
  const returnTimesCondition = `and (returnTimes = '${filterIndex.returnTimes}' or '${filterIndex.returnTimes}' = '')`;
  const modelCondition = `and (Model = '${filterIndex.Model}' or '${filterIndex.Model}' = '')`;
  const unitCondition = `and (Unit = '${filterIndex.Unit}' or '${filterIndex.Unit}' = '')`;
  const machineSerialCondition = `and (machineSerial like '%${filterIndex.machineSerial}%' or '${filterIndex.machineSerial}' = '')`;
  const QRCodeCondition = `and (QRCode like '%${filterIndex.QRCode}%' or '${filterIndex.QRCode}' = '')`;
  const dateHappenCondition = `and (dateHappen >= '${filterIndex.dateHappen_From ? filterIndex.dateHappen_From : "1900/1/1"}' and dateHappen <= '${filterIndex.dateHappen_To ? filterIndex.dateHappen_To : currentDate}' ${!filterIndex.dateHappen_From && !filterIndex.dateHappen_To ? "or 1 = 1" : ""})`;

  const datePCBReceive1Condition = `and (PCB_receiveDate_1 >= '${filterIndex.PCB_receiveDate_1_From ? filterIndex.PCB_receiveDate_1_From : "1900/1/1"}' and PCB_receiveDate_1 <= '${filterIndex.PCB_receiveDate_1_To ? filterIndex.PCB_receiveDate_1_To : currentDate}' ${!filterIndex.PCB_receiveDate_1_From && !filterIndex.PCB_receiveDate_1_To ? "or 1 = 1" : ""})`;

  const datePE2ReceiveCondition = `and (PE2_receiveDate >= '${filterIndex.PE2_receiveDate_From ? filterIndex.PE2_receiveDate_From : "1900/1/1"}' and PE2_receiveDate <= '${filterIndex.PE2_receiveDate_To ? filterIndex.PE2_receiveDate_To : currentDate}' ${!filterIndex.PE2_receiveDate_From && !filterIndex.PE2_receiveDate_To ? "or 1 = 1" : ""})`;

  const dateInvestigateCondition = `and (investigationDate >= '${filterIndex.investigationDate_From ? filterIndex.investigationDate_From : "1900/1/1"}' and investigationDate <= '${filterIndex.investigationDate_To ? filterIndex.investigationDate_To : currentDate}' ${!filterIndex.investigationDate_From && !filterIndex.investigationDate_To ? "or 1 = 1" : ""})`;

  const datePCBReceive2Condition = `and (PCB_receiveDate_2 >= '${filterIndex.PCB_receiveDate_2_From ? filterIndex.PCB_receiveDate_2_From : "1900/1/1"}' and PCB_receiveDate_2 <= '${filterIndex.PCB_receiveDate_2_To ? filterIndex.PCB_receiveDate_2_To : currentDate}' ${!filterIndex.PCB_receiveDate_2_From && !filterIndex.PCB_receiveDate_2_To ? "or 1 = 1" : ""})`;

  const datePCBReceiveCondition = `and (PCB_receiveDate >= '${filterIndex.PCB_receiveDate_2_From ? filterIndex.PCB_receiveDate_2_From : "1900/1/1"}' and PCB_receiveDate <= '${filterIndex.PCB_receiveDate_2_To ? filterIndex.PCB_receiveDate_2_To : currentDate}' ${!filterIndex.PCB_receiveDate_2_From && !filterIndex.PCB_receiveDate_2_To ? "or 1 = 1" : ""})`;

  let query = `select * from ${factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${isLineOutCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${machineSerialCondition} ${dateHappenCondition} ${datePCBReceive1Condition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceive2Condition} order by id desc offset ${currentPage * RESULTS_PER_PAGE} rows fetch next ${RESULTS_PER_PAGE} rows only`;
  let queryQty = `select count(*) as totalQty from ${factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${isLineOutCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${machineSerialCondition} ${dateHappenCondition} ${datePCBReceive1Condition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceive2Condition}`;
  let queryExport = `select [ID]
  ,[QRCode]
  ,[Model]
  ,[Unit]
  ,[unitNo]
  ,[Line]
  ,[Station]
  ,[failCode]
  ,[failDescription]
  ,case when [dateHappen] is null or [dateHappen] = '' then null else cast([dateHappen] as datetime) end as [dateHappen]
  ,[ASSY_Investigation]
  ,[recheckPIC]
  ,case when [inputDate] is null or [inputDate] = '' then null else cast([inputDate] as datetime) end as [inputDate]
  ,[PIC]
  ,case when [PCB_receiveDate_1] is null or [PCB_receiveDate_1] = '' then null else cast([PCB_receiveDate_1] as datetime) end as [PCB_receiveDate_1]
  ,[PCB_receivePIC_1]
  ,case when [PE2_receiveDate] is null or [PE2_receiveDate] = '' then null else cast([PE2_receiveDate] as datetime) end as [PE2_receiveDate]
  ,[PE2_receivePIC]
  ,[causeCategory]
  ,[causeDetail]
  ,[NGLocation]
  ,[NGPartNo]
  ,[NGPartName]
  ,case when [investigationDate] is null or [investigationDate] = '' then null else cast([investigationDate] as datetime) end as [investigationDate]
  ,[investigationPIC]
  ,[responsibleProcess]
  ,case when [PCB_receiveDate_2] is null or [PCB_receiveDate_2] = '' then null else cast([PCB_receiveDate_2] as datetime) end as [PCB_receiveDate_2]
  ,[PCB_receivePIC_2]
  ,[Status]
  ,[returnTimes]
  ,[machineSerial]
  ,[slipNo]
  ,[NGImage]
  ,[isLineOut]
  ,[lineOut_investigationResult]
  ,[lineOut_PE2PIC]
  ,[NGLot]
  ,[Maker]
  ,[repairResult]
  ,case when [repairDate] is null or [repairDate] = '' then null else cast([repairDate] as datetime) end as [repairDate]
  ,[noReturnPCB]
   from ${factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${isLineOutCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${machineSerialCondition} ${dateHappenCondition} ${datePCBReceive1Condition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceive2Condition} order by id desc`;

  if (type === "PCB Defect") {
    query = `select * from ${factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${QRCodeCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${dateHappenCondition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceiveCondition} order by id desc offset ${currentPage * RESULTS_PER_PAGE} rows fetch next ${RESULTS_PER_PAGE} rows only`;
    queryQty = `select count(*) as totalQty from ${factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${QRCodeCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${dateHappenCondition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceiveCondition}`;
    queryExport = `select [ID]
    ,[QRCode]
    ,[Model]
    ,[Unit]
    ,[Line]
    ,[Station]
    ,[failCode]
    ,[failDescription]
    ,[techAnalyzation]
    ,case when [dateHappen] is null or [dateHappen] = '' then null else cast([dateHappen] as datetime) end as [dateHappen]
    ,case when [inputDate] is null or [inputDate] = '' then null else cast([inputDate] as datetime) end as [inputDate]
    ,[PIC]
    ,case when [PE2_receiveDate] is null or [PE2_receiveDate] = '' then null else cast([PE2_receiveDate] as datetime) end as [PE2_receiveDate]
    ,[PE2_receivePIC]
    ,[causeCategory]
    ,[causeDetail]
    ,[NGLocation]
    ,[NGPartNo]
    ,[NGPartName]
    ,case when [investigationDate] is null or [investigationDate] = '' then null else cast([investigationDate] as datetime) end as [investigationDate]
    ,[investigationPIC]
    ,[responsibleProcess]
    ,case when [PCB_receiveDate] is null or [PCB_receiveDate] = '' then null else cast([PCB_receiveDate] as datetime) end as [PCB_receiveDate]
    ,[PCB_receivePIC]
    ,[Status]
    ,[returnTimes]
    ,[Cavity]
    ,[unitNo]
    ,[slipNo]
    ,[NGLot]
    ,[Maker]
    ,[repairResult]
    ,case when [repairDate] is null or [repairDate] = '' then null else cast([repairDate] as datetime) end as [repairDate]
     from ${factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation} where Status not like '%deleted%' and Status not like '%status%' ${IDCondition} ${QRCodeCondition} ${statusCondition} ${returnTimesCondition} ${modelCondition} ${unitCondition} ${dateHappenCondition} ${datePE2ReceiveCondition} ${dateInvestigateCondition} ${datePCBReceiveCondition} order by id desc`;
  }

  return { query, queryQty, queryExport };
}

export function addItemsASSY({
  form,
  currentUser,
  factory,
}: {
  form: z.infer<typeof ASSYInfoSchema>;
  currentUser: string | null;
  factory: string;
}) {
  const currentDate = getCurrentDate();

  const insertQuery = `insert into ${factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1} 
  (
    Model, 
    Unit,
    unitNo,
    Line,
    Station,
    failCode,
    failDescription,
    dateHappen,
    recheckPIC,
    inputDate,
    PIC,
    machineSerial,
    isLineOut,
    lineOut_investigationResult,
    lineOut_PE2PIC,
    noReturnPCB,
    ASSY_Investigation,
    Status,
    returnTimes
  ) 
  values 
  (
    ${processedQueryValue(form.Model)}, 
    ${processedQueryValue(form.Unit)}, 
    ${processedQueryValue(form.unitNo)}, 
    ${processedQueryValue(form.Line)}, 
    ${processedQueryValue(form.Station)}, 
    ${processedQueryValue(form.failCode)}, 
    ${processedQueryValue(form.failDescription)}, 
    ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    ${processedQueryValue(form.recheckPIC)}, 
    ${processedQueryValue(currentDate)}, 
    ${processedQueryValue(currentUser)},
    ${processedQueryValue(form.machineSerial)}, 
    ${form.isLineOut === "Normal" ? null : 1}, 
    ${processedQueryValue(form.lineOut_investigationResult)}, 
    ${processedQueryValue(form.lineOut_PE2PIC)}, 
    ${form.noReturnPCB ? 1 : null}, 
    ${processedQueryValue(form.ASSY_Investigation)}, 
    ${!form.noReturnPCB ? processedQueryValue(ASSY_STATUS[0].value) : "'Complete'"},
    1
  )`;

  return { insertQuery };
}
export function reviseItemsASSY({
  form,
  currentUser,
  activeItem,
  factory,
}: {
  form: z.infer<typeof ASSYInfoSchema>;
  currentUser: string | null;
  activeItem: TInvestigationItem;
  factory: string;
}) {
  const reviseQuery = `update ${activeItem.returnTimes === 1 ? (factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1) : factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2}
  set
    Model = ${processedQueryValue(form.Model)},
    Unit = ${processedQueryValue(form.Unit)}, 
    unitNo = ${processedQueryValue(form.unitNo)}, 
    Line = ${processedQueryValue(form.Line)}, 
    Station = ${processedQueryValue(form.Station)}, 
    failCode = ${processedQueryValue(form.failCode)}, 
    failDescription = ${processedQueryValue(form.failDescription)}, 
    dateHappen = ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    recheckPIC = ${processedQueryValue(form.recheckPIC)}, 
    PIC = ${processedQueryValue(currentUser)},
    machineSerial = ${processedQueryValue(form.machineSerial)},
    isLineOut = ${form.isLineOut === "Normal" ? null : 1},
    lineOut_investigationResult = ${form.isLineOut === "Normal" ? null : processedQueryValue(form.lineOut_investigationResult)},
    lineOut_PE2PIC = ${form.isLineOut === "Normal" ? null : processedQueryValue(form.lineOut_PE2PIC)},
    noReturnPCB = ${form.noReturnPCB ? 1 : null},
    ASSY_Investigation = ${!form.noReturnPCB ? null : processedQueryValue(form.ASSY_Investigation)}
    ${form.noReturnPCB ? ", Status = 'Complete'" : ""}
  where 
    ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;
  // Status = ${!form.noReturnPCB ? processedQueryValue(ASSY_STATUS[0].value) : "'Complete'"}

  return { reviseQuery };
}
export function returnItemsASSY1st({
  form,
  activeItem,
  currentUser,
  factory,
  pageType,
}: {
  form: z.infer<typeof ASSYInfoSchema>;
  activeItem: TInvestigationItem;
  currentUser: string | null;
  factory: string;
  pageType: TPage;
}) {
  const query = `update ${factory === "TL" ? (activeItem.returnTimes === 1 ? TL_ASSY_Investigation_L1 : TL_ASSY_Investigation_L2) : activeItem.returnTimes === 1 ? TS_ASSY_Investigation_L1 : TS_ASSY_Investigation_L2} set Status = '${pageType === "ASSY" ? ASSY_STATUS[0].value : PE2_STATUS[0].value}',  
  unitNo = ${processedQueryValue(form.unitNo)}, 
  Line = ${processedQueryValue(form.Line)}, 
  Station = ${processedQueryValue(form.Station)}, 
  failCode = ${processedQueryValue(form.failCode)}, 
  failDescription = ${processedQueryValue(form.failDescription)}, 
  dateHappen = ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
  recheckPIC = ${processedQueryValue(form.recheckPIC)}, 
  PIC = ${processedQueryValue(currentUser)},
  machineSerial = ${processedQueryValue(form.machineSerial)},
  isLineOut = ${form.isLineOut === "Normal" ? null : 1},
  lineOut_investigationResult = ${form.isLineOut === "Normal" ? null : processedQueryValue(form.lineOut_investigationResult)},
  lineOut_PE2PIC = ${form.isLineOut === "Normal" ? null : processedQueryValue(form.lineOut_PE2PIC)},
  noReturnPCB = null,
  ASSY_Investigation = null
  where ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

  return { query };
}
export function returnItemsASSY({
  form,
  activeItem,
  currentUser,
  factory,
  pageType,
}: {
  form: z.infer<typeof ASSYInfoSchema>;
  activeItem: TInvestigationItem;
  currentUser: string | null;
  factory: string;
  pageType: TPage;
}) {
  const currentDate = getCurrentDate();

  const returnQuery1 = `update ${activeItem.returnTimes === 1 ? (factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1) : factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2} 
  set
    Status = 'Return PE2'
  where 
    ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

  // repairResult = ${pageType === "ASSY" ? processedQueryValue(activeItem.repairResult) : "'NG'"},
  // repairDate = ${pageType === "ASSY" ? processedQueryValue(activeItem.repairDate) : processedQueryValue(currentDate)}

  const returnQuery2 = `insert into ${factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2} 
  (
    ID,
    Model, 
    Unit,
    unitNo,
    Line,
    Station,
    failCode,
    failDescription,
    dateHappen,
    recheckPIC,
    inputDate,
    PIC,
    machineSerial,
    isLineOut,
    lineOut_investigationResult,
    lineOut_PE2PIC,
    noReturnPCB,
    ASSY_Investigation,
    Status,
    returnTimes
  ) 
  values 
  (
    ${processedQueryValue(activeItem.ID)},
    ${processedQueryValue(form.Model)}, 
    ${processedQueryValue(form.Unit)}, 
    ${processedQueryValue(form.unitNo)}, 
    ${processedQueryValue(form.Line)}, 
    ${processedQueryValue(form.Station)}, 
    ${processedQueryValue(form.failCode)}, 
    ${processedQueryValue(form.failDescription)}, 
    ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    ${processedQueryValue(form.recheckPIC)}, 
    ${processedQueryValue(currentDate)}, 
    ${pageType === "ASSY" ? processedQueryValue(currentUser) : processedQueryValue(activeItem.PIC)},
    ${processedQueryValue(form.machineSerial)}, 
    ${form.isLineOut === "Normal" ? null : 1}, 
    ${processedQueryValue(form.lineOut_investigationResult)}, 
    ${processedQueryValue(form.lineOut_PE2PIC)}, 
    ${form.noReturnPCB ? 1 : null}, 
    ${processedQueryValue(form.ASSY_Investigation)}, 
    ${!form.noReturnPCB ? (pageType === "ASSY" ? processedQueryValue(ASSY_STATUS[0].value) : processedQueryValue(PE2_STATUS[0].value)) : "'Complete'"},
    ${activeItem.returnTimes + 1}
  )`;

  return { returnQuery1, returnQuery2 };
}
export function deleteItemsASSY({
  activeItem,
  factory,
}: {
  activeItem: TInvestigationItem;
  factory: string;
}) {
  const deleteQuery = `update ${factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1} set Status = 'Deleted' where ID = ${activeItem.ID}`;

  return { deleteQuery };
}

export function addItemsPCB({
  form,
  currentUser,
  factory,
}: {
  form: z.infer<typeof PCBInfoSchema>;
  currentUser: string | null;
  factory: string;
}) {
  const currentDate = getCurrentDate();

  const insertQuery = `insert into ${factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1} 
  (
    Model, 
    Station, 
    failCode, 
    Unit, 
    Line, 
    dateHappen, 
    QRCode, 
    unitNo, 
    Cavity, 
    failDescription, 
    techAnalyzation, 
    inputDate, 
    PIC,
    Status,
    returnTimes
  ) 
  values 
  (
    ${processedQueryValue(form.Model)}, 
    ${processedQueryValue(form.Station)}, 
    ${processedQueryValue(form.failCode)}, 
    ${processedQueryValue(form.Unit)}, 
    ${processedQueryValue(form.Line)}, 
    ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    ${processedQueryValue(form.QRCode)}, 
    ${processedQueryValue(form.unitNo)}, 
    ${processedQueryValue(form.Cavity)}, 
    ${processedQueryValue(form.failDescription)}, 
    ${processedQueryValue(form.techAnalyzation)}, 
    ${processedQueryValue(currentDate)}, 
    ${processedQueryValue(currentUser)},
    ${processedQueryValue(PCB_PCB_STATUS[0].value)},
    1
  )`;

  return { insertQuery };
}
export function reviseItemsPCB({
  form,
  currentUser,
  activeItem,
  factory,
}: {
  form: z.infer<typeof PCBInfoSchema>;
  currentUser: string | null;
  activeItem: TInvestigationItem;
  factory: string;
}) {
  const reviseQuery = `update ${activeItem.returnTimes === 1 ? (factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1) : factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2}
  set
    Model = ${processedQueryValue(form.Model)},
    Station = ${processedQueryValue(form.Station)}, 
    failCode = ${processedQueryValue(form.failCode)}, 
    Unit = ${processedQueryValue(form.Unit)}, 
    Line =${processedQueryValue(form.Line)}, 
    dateHappen = ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    QRCode = ${processedQueryValue(form.QRCode)}, 
    unitNo = ${processedQueryValue(form.unitNo)}, 
    Cavity = ${processedQueryValue(form.Cavity)}, 
    failDescription = ${processedQueryValue(form.failDescription)}, 
    techAnalyzation = ${processedQueryValue(form.techAnalyzation)}, 
    PIC =${processedQueryValue(currentUser)}
  where 
    ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

  return { reviseQuery };
}
export function returnItemsPCB({
  form,
  currentUser,
  activeItem,
  factory,
}: {
  form: z.infer<typeof PCBInfoSchema>;
  currentUser: string | null;
  activeItem: TInvestigationItem;
  factory: string;
}) {
  const currentDate = getCurrentDate();

  const returnQuery1 = `update ${activeItem.returnTimes === 1 ? (factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1) : factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2} 
  set
    Status = 'Return PE2'
  where 
    ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

  // repairResult = 'NG',
  // repairDate = ${processedQueryValue(currentDate)}

  const returnQuery2 = `insert into ${factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2} 
  (
    ID, 
    Model, 
    Station, 
    failCode, 
    Unit, 
    Line, 
    dateHappen, 
    QRCode, 
    unitNo, 
    Cavity, 
    failDescription, 
    techAnalyzation, 
    inputDate, 
    PIC,
    Status,
    returnTimes
  ) 
  values 
  (
    ${processedQueryValue(activeItem.ID)},
    ${processedQueryValue(form.Model)}, 
    ${processedQueryValue(form.Station)}, 
    ${processedQueryValue(form.failCode)}, 
    ${processedQueryValue(form.Unit)}, 
    ${processedQueryValue(form.Line)}, 
    ${processedQueryValue(processedQueryDate(form.dateHappen))}, 
    ${processedQueryValue(form.QRCode)}, 
    ${processedQueryValue(form.unitNo)}, 
    ${processedQueryValue(form.Cavity)}, 
    ${processedQueryValue(form.failDescription)}, 
    ${processedQueryValue(form.techAnalyzation)}, 
    ${processedQueryValue(currentDate)}, 
    ${processedQueryValue(currentUser)},
    ${processedQueryValue(PE2_STATUS[0].value)},
    ${activeItem.returnTimes + 1}
  )`;

  return { returnQuery1, returnQuery2 };
}
export function deleteItemsPCB({
  activeItem,
  factory,
}: {
  activeItem: TInvestigationItem;
  factory: string;
}) {
  const deleteQuery = `update ${factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1} set Status = 'Deleted' where ID = ${activeItem.ID}`;

  return { deleteQuery };
}

export function getQueryExt(codeList: TCodeList[]) {
  if (codeList.length === 0) return "undefined";

  const CODELIST_LENGTH = codeList.length;
  let query = `select trim(FullName) as FullName, trim(Code) as Code, concat(trim(Factory), ' ', trim(Dept)) as Dept, trim(Phone) as Ext, Email from [UserInformation].[dbo].${UserInformationTable} where `;
  codeList.map((item, index) => {
    query += `Code = '${item.Code}' ${index < CODELIST_LENGTH - 1 ? "or " : ""}`;
  });

  query += " order by id desc";

  return query;
}

export const createExcel = async ({ fileName, excelSQL }: TCreateExcel) => {
  const API_URL = `${BASE_URL}/custom/createexcel`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fileName,
      excelSQL,
      DB: "pcbdefect",
      savePath: DOCS_PATH_EXPORT,
      export: true,
    }),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};
export const exportExcel = async ({ fileName }: TExportExcel) => {
  const API_URL = `${BASE_URL}/custom/exportexcel?fileName=${fileName}&path=${DOCS_PATH_EXPORT}`;
  try {
    const response = await fetch(API_URL, {
      method: "POST",
    })
      .then((res) => {
        return res.blob();
      })
      .then((blob) => URL.createObjectURL(blob))
      .then((url) => {
        let link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return {
          errCode: 0,
          errMessage: "Success!",
        };
      });
    return response;
  } catch (e) {
    return {
      errCode: 1,
      fileName,
      DOCS_PATH_EXPORT,
      errMessage: e,
    };
  }
};
export const uploadExcel = async ({
  updateBy,
  fileName,
  file,
  table,
}: {
  updateBy: string;
  fileName: string;
  file: any;
  table: string;
}) => {
  const API_URL = `${BASE_URL}/pcbdefect/upload?savePath=${DOCS_PATH_UPLOAD}&fileName=${fileName}&updateBy=${updateBy}&table=${table}`;

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};
export const uploadImage = async ({
  fileName,
  file,
}: {
  fileName: string;
  file: any;
}) => {
  const API_URL = `${BASE_URL}/custom/upload?savePath=${DOCS_PATH_IMAGE}&fileName=${fileName}`;
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};
