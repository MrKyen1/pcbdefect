"use client";

import { InvestigationItemsContext } from "@/context/InvestigationItemsContextProvider";
import { useState, useEffect, useContext } from "react";
import {
  TCodeList,
  TComboBox,
  TDefect,
  TExportFilterIndex,
  TExt,
  TInvestigationItem,
  TLocation,
  TNGList,
  TPage,
  TQueryArgs,
  TVisualizeNGCategory,
} from "./types";
import {
  BASE_URL,
  TL_Location,
  TL_NGList,
  TL_SettingInvestigation,
  TL_VIEW_ASSY_Investigation,
  TL_VIEW_PCB_Investigation,
  TS_Location,
  TS_NGList,
  TS_SettingInvestigation,
  TS_VIEW_ASSY_Investigation,
  TS_VIEW_PCB_Investigation,
  comboBoxSplitCharacter,
} from "./constants";
import {
  getCurrentDate,
  getQueryExt,
  getQueryInvestigationItems,
  getQueryInvestigationItemsExport,
} from "./utils";
import { useQuery } from "@tanstack/react-query";
import { AdminContext } from "@/context/AdminContextProvider";
import { ExportContext } from "@/context/ExportContextProvider";

export function useOtherData<T>(type: string, query: string, dev?: any) {
  const { data, isLoading, isError } = useQuery({
    queryKey: [type, query + dev],
    queryFn: async (): Promise<T> => {
      const response = await fetch(`${BASE_URL}/query/select`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: query,
          db: `pcbdefect`,
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      return response.json();
    },
    enabled:
      // !query?.includes("''") &&
      !query?.includes("undefined") &&
      (query.includes("is null") ||
        query.includes("is not null") ||
        !query?.includes("null")),
  });

  return { data, isLoading, isError };
}

export const useInvestigationItemsExport = ({
  factory,
  type,
  currentPage,
  refresh,
  filterIndex,
}: {
  factory: string | undefined;
  type: TDefect;
  currentPage: number;
  refresh?: boolean;
  filterIndex: TExportFilterIndex;
}) => {
  const { query, queryQty } = getQueryInvestigationItemsExport({
    factory,
    type,
    currentPage,
    filterIndex,
  });

  const { isLoading: isLoadingQty, data: investigationItemsExportQty } =
    useOtherData<{ totalQty: number }[]>(
      "investigationItemsExportQty",
      factory ? queryQty : "undefined",
      type + factory + filterIndex + refresh,
    );

  const { isLoading, data: investigationItemsExport } = useOtherData<
    TInvestigationItem[]
  >(
    "investigationItemsExport",
    factory ? query : "undefined",
    type + factory + currentPage + filterIndex + refresh,
  );

  return {
    isLoading,
    isLoadingQty,
    investigationItemsExport,
    investigationItemsExportQty,
  };
};

export const useInvestigationItems = ({
  pageType,
  type,
  assyType,
  searchForm,
  refresh,
  factory,
}: TQueryArgs) => {
  // const [isLoading, setIsLoading] = useState(false);
  // const [investigationItems, setInvestigationItems] = useState<
  //   TInvestigationItem[] | null
  // >(null);

  const query = getQueryInvestigationItems({
    pageType,
    type,
    assyType,
    searchForm,
    factory,
  });

  const { isLoading, data: investigationItems } = useOtherData<
    TInvestigationItem[]
  >("investigationItems", factory ? query : "undefined", query + refresh);

  // useEffect(() => {
  //   const getData = async () => {
  //     setIsLoading(true);

  //     const response = await fetch(`${BASE_URL}/query/select`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         query,
  //         db: `pcbdefect`,
  //       }),
  //     });

  //     const data = await response.json();
  //     setInvestigationItems(data);
  //     setIsLoading(false);
  //   };

  //   getData();
  // }, [query, refresh]);

  return { isLoading, investigationItems };
};

export function useCauseCategory(
  type: TDefect,
  factory: string | undefined,
  refresh?: boolean,
) {
  const targetLabel =
    type === "ASSY Defect" ? "ASSY_causeCategory" : "PCB_causeCategory";
  const { data: causeCategory } = useOtherData<TComboBox[]>(
    "causeCategory",
    factory
      ? `select f.value as 'label', f.value as 'value' from ${factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} CROSS APPLY string_split(Value, '${comboBoxSplitCharacter}') as f where Label = '${targetLabel}'`
      : "undefined",
    type + factory + refresh,
  );
  return { causeCategory };
}

export function useResponsibleProcess(
  factory: string | undefined,
  refresh?: boolean,
) {
  const { data: responsibleProcess } = useOtherData<TComboBox[]>(
    "responsibleProcess",
    factory
      ? `select f.value as 'label', f.value as 'value' from ${factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} CROSS APPLY string_split(Value, '${comboBoxSplitCharacter}') as f where Label = 'responsibleProcess'`
      : "undefined",
    factory ?? "" + refresh,
  );
  return { responsibleProcess };
}

export function useNGLocationList({
  activeItem,
  factory,
}: {
  activeItem: TInvestigationItem | null;
  factory: string | undefined;
}) {
  const { data: NGLocationList } = useOtherData<TComboBox[]>(
    "NGLocationList",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(Location, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(Location, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${factory === "TL" ? TL_Location : TS_Location} where Model = '${activeItem?.Model ?? ""}'`
      : "undefined",
    activeItem?.ID ?? "" + factory,
  );
  return { NGLocationList };
}

export function useNGPartNoList({
  selectedNGLocation,
  activeItem,
  factory,
}: {
  selectedNGLocation: string;
  activeItem: TInvestigationItem | null;
  factory: string | undefined;
}) {
  const { data: NGPartNoList } = useOtherData<TComboBox[]>(
    "NGPartNoList",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(partNo, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(partNo, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${factory === "TL" ? TL_Location : TS_Location} where Model = '${activeItem?.Model ?? ""}' and Location = '${selectedNGLocation}'`
      : "undefined",
    selectedNGLocation + activeItem?.ID + factory,
  );
  return { NGPartNoList };
}

export function useNGPartNameList({
  selectedNGLocation,
  selectedNGPartNo,
  activeItem,
  factory,
}: {
  selectedNGLocation: string;
  selectedNGPartNo: string;
  activeItem: TInvestigationItem | null;
  factory: string | undefined;
}) {
  const { data: NGPartNameList } = useOtherData<TComboBox[]>(
    "NGPartNameList",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(partName, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(partName, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${factory === "TL" ? TL_Location : TS_Location} where Model = '${activeItem?.Model ?? ""}' and Location = '${selectedNGLocation}' and partNo = '${selectedNGPartNo}'`
      : "undefined",
    selectedNGPartNo + selectedNGLocation + activeItem?.ID + factory,
  );

  return { NGPartNameList };
}

export function useReturnInfo({
  type,
  activeItem,
  factory,
}: {
  type: TDefect;
  activeItem: TInvestigationItem | null;
  factory: string | undefined;
}) {
  const { data: returnInfo } = useOtherData<TInvestigationItem[]>(
    "returnInfo",
    factory && activeItem && activeItem?.returnTimes > 1
      ? `select returnTimes, Unit, unitNo, Station, failCode, failDescription, dateHappen, causeCategory, causeDetail, NGLocation, NGPartNo, NGPartName, investigationDate, investigationPIC, responsibleProcess, repairResult, repairDate ${type === "ASSY Defect" ? ", machineSerial, lineOut_PE2PIC, lineOut_investigationResult" : ""} from ${type === "ASSY Defect" ? (factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation) : factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation} where ID = '${activeItem?.ID ?? ""}' order by returnTimes asc`
      : "undefined",
    activeItem?.ID ?? "" + factory,
  );

  return { returnInfo };
}

export function useUnit(
  pageType: TPage,
  factory: string | undefined,
  type?: TDefect,
  refresh?: boolean,
) {
  const query =
    factory &&
    (pageType === "ASSY" ||
      (pageType === "PCB" && type === "PCB Defect") ||
      pageType === "Setting" ||
      pageType === "Export")
      ? `select f.value as 'label', f.value as 'value' from ${factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} CROSS APPLY string_split(Value, '${comboBoxSplitCharacter}') as f where Label = 'Unit'`
      : "undefined";

  const { data: unitList } = useOtherData<TComboBox[]>(
    "unitList",
    query,
    pageType + factory + type + refresh,
  );

  return { unitList };
}
export function useUnitExport(
  pageType: TPage,
  factory: string | undefined,
  model: string,
  type?: TDefect,
  refresh?: boolean,
) {
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const modelCondition = `${model ? `and Model = '${model}'` : ""}`;

  const query = `select distinct REPLACE(REPLACE(REPLACE(Unit, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(Unit, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${targetTable} where NGLocation is not null and NGLocation != '' ${modelCondition}`;
  const { data: unitList } = useOtherData<TComboBox[]>(
    "unitList",
    factory ? query : "undefined",
    pageType + factory + model + type + refresh,
  );

  return { unitList };
}

export function useUnitNo(factory: string | undefined, refresh?: boolean) {
  const { data: unitNoList } = useOtherData<TComboBox[]>(
    "unitNoList",
    factory
      ? `select f.value as 'label', f.value as 'value' from ${factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} CROSS APPLY string_split(Value, '${comboBoxSplitCharacter}') as f where Label = 'unitNo'`
      : "undefined",
    factory ?? "" + refresh,
  );

  return { unitNoList };
}

export function useLine(
  pageType: TPage,
  factory: string | undefined,
  type?: TDefect,
  refresh?: boolean,
) {
  let targetLabel = "undefined";

  if (pageType === "ASSY") targetLabel = "ASSY_Line";
  if (pageType === "PCB" && type === "PCB Defect") targetLabel = "PCB_Line";

  const { data: lineList } = useOtherData<TComboBox[]>(
    "lineList",
    factory
      ? `select f.value as 'label', f.value as 'value' from ${factory === "TL" ? TL_SettingInvestigation : TS_SettingInvestigation} CROSS APPLY string_split(Value, '${comboBoxSplitCharacter}') as f where Label = '${targetLabel}'`
      : "undefined",
    pageType + factory + type + refresh,
  );

  return { lineList };
}

export function useModel(
  pageType: TPage,
  type: TDefect,
  factory: string | undefined,
) {
  let targetProcess = "undefined";

  if (pageType === "ASSY") targetProcess = "ASSY";
  if (pageType === "PCB" && type === "PCB Defect") targetProcess = "PCB";

  const { data: modelList } = useOtherData<TComboBox[]>(
    "modelList",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(Model, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(Model, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${factory === "TL" ? TL_NGList : TS_NGList} where Process = '${targetProcess}'`
      : "undefined",
    pageType + type + factory,
  );

  return { modelList };
}
export function useModelExport(
  type: TDefect,
  factory: string | undefined,
  Year?: string,
) {
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const yearCondition = `${Year ? ` where causeCategory is not null and causeCategory != '' and dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and year(dateHappen) = ${Year} ` : ""}`;

  const { data: modelList } = useOtherData<TComboBox[]>(
    "modelListExport",
    factory
      ? `select distinct Model as label, Model as value from ${targetTable} ${yearCondition} order by Model`
      : "undefined",
    type + factory + Year,
  );

  return { modelList };
}

export function useStation(
  pageType: TPage,
  selectedModel: string,
  factory: string | undefined,
) {
  const targetProcess = pageType === "ASSY" ? "ASSY" : "PCB";
  const { data: stationList } = useOtherData<TComboBox[]>(
    "stationList",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(Station, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(Station, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${factory === "TL" ? TL_NGList : TS_NGList} where Model = '${selectedModel ?? ""}' and Process = '${targetProcess}' and Station is not null and Station != ''`
      : "undefined",
    pageType + selectedModel + factory,
  );

  return { stationList };
}

export function useFailCode(
  pageType: TPage,
  selectedModel: string,
  selectedStation: string,
  factory: string | undefined,
) {
  const targetProcess = pageType === "ASSY" ? "ASSY" : "PCB";
  const { data: failCodeList } = useOtherData<TComboBox[]>(
    "failCodeList",
    factory
      ? `select distinct concat(trim(failCode), 'F - ', trim(REPLACE(REPLACE(REPLACE(Phenomenon, CHAR(13), ''), CHAR(10), ' '), '"', ''))) as label, concat(trim(failCode), 'F - ', trim(REPLACE(REPLACE(REPLACE(Phenomenon, CHAR(13), ''), CHAR(10), ' '), '"', ''))) as value from ${factory === "TL" ? TL_NGList : TS_NGList} where Model = '${selectedModel ?? ""}' and Station = '${selectedStation ?? ""}' and Process = '${targetProcess}' and failCode is not null and failCode != ''`
      : "undefined",
    pageType + selectedModel + selectedStation + factory,
  );

  return { failCodeList };
}
export function useFailCodeVisualLize(
  type: TDefect,
  factory: string | undefined,
  model: string,
  unit: string,
) {
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const modelCondition = `${model ? ` and Model = '${model}'` : ""}`;
  const unitCondition = `${unit ? ` and Unit = '${unit}'` : ""}`;

  const { data: failCodeList } = useOtherData<TComboBox[]>(
    "failCodeListVisualize",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(failCode, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(failCode, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${targetTable} where NGLocation is not null and NGLocation != '' and failCode is not null ${modelCondition} ${unitCondition}`
      : "undefined",
    type + model + factory + unit,
  );

  return { failCodeList };
}

export function useLocation(
  factory: string | undefined,
  offset: number,
  search: {
    model: string;
    unit: string;
    location: string;
    partNo: string;
    partName: string;
  },
  refresh?: boolean,
) {
  const { isLoading, data: Location } = useOtherData<TLocation[]>(
    "Location",
    factory
      ? `select * from ${factory === "TL" ? TL_Location : TS_Location} WHERE model like '%${search.model}%' AND unit like '%${search.unit}%' AND location like '%${search.location}%' AND partNo like '%${search.partNo}%' AND partName like '%${search.partName}%' ORDER BY No OFFSET ${offset} ROWS FETCH NEXT 20 ROWS ONLY`
      : "undefined",
    factory ?? "" + offset + refresh,
  );

  return { isLoading, Location };
}
export function useLocationVisualize({
  factory,
  model,
  type,
  unit,
  failCode,
  dateHappen_From,
  dateHappen_To,
  qty,
}: {
  factory: string | undefined;
  model: string;
  type: TDefect;
  unit: string;
  failCode: string;
  dateHappen_From: string;
  dateHappen_To: string;
  qty: number;
}) {
  const currentDate = getCurrentDate();
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const modelCondition = `${model ? `and Model = '${model}'` : ""}`;
  const unitCondition = `${unit ? `and Unit = '${unit}'` : ""}`;
  const failCodeCondition = `${failCode ? `and failCode = '${failCode}'` : ""}`;
  const dateHappenCondition = `and (dateHappen >= '${dateHappen_From ? dateHappen_From : "1900/1/1"}' and dateHappen <= '${dateHappen_To ? dateHappen_To : currentDate}' ${!dateHappen_From && !dateHappen_To ? "or 1 = 1" : ""})`;

  const { isLoading, data } = useOtherData<{ name: string; value: string }[]>(
    "LocationVisualize",
    factory
      ? `select distinct top ${qty} concat(NGLocation, ' (', (select count(*) from ${targetTable} tb2 where tb1.NGLocation = tb2.NGLocation ${modelCondition} ${unitCondition} ${failCodeCondition} ${dateHappenCondition}), ' pcs)') as name, (select count(*) from ${targetTable} tb2 where tb1.NGLocation = tb2.NGLocation ${modelCondition} ${unitCondition} ${failCodeCondition} ${dateHappenCondition}) as value from ${targetTable} tb1 where NGLocation is not null and NGLocation != '' ${modelCondition} ${unitCondition} ${failCodeCondition} ${dateHappenCondition} order by value desc`
      : "undefined",
    factory +
      model +
      type +
      unit +
      failCode +
      dateHappen_From +
      dateHappen_To +
      qty,
  );

  return { isLoading, data };
}

export function useNGList(
  factory: string | undefined,
  offset: number,
  search: {
    model: string;
    station: string;
    failCode: string;
    phenomenon: string;
    process: string;
  },
  refresh?: boolean,
) {
  const { isLoading, data: NGList } = useOtherData<TNGList[]>(
    "NGList",
    factory
      ? `select * from ${factory === "TL" ? TL_NGList : TS_NGList} WHERE model LIKE '%${search.model}%' AND station LIKE '%${search.station}%' AND failCode LIKE '%${search.failCode}%' AND phenomenon LIKE '%${search.phenomenon}%' AND process LIKE '%${search.process}%' ORDER BY id OFFSET ${offset} ROWS FETCH NEXT 20 ROWS ONLY`
      : "undefined",
    factory ?? "" + offset + refresh,
  );

  return { isLoading, NGList };
}

export function useNGCategory(
  factory: string | undefined,
  type: TDefect,
  Model: string,
  Year: string,
) {
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const modelCondition = `${Model ? ` and Model = '${Model}'` : ""}`;

  const { data: NGCategoryList } = useOtherData<TComboBox[]>(
    "failCodeListVisualize",
    factory
      ? `select distinct REPLACE(REPLACE(REPLACE(causeCategory, CHAR(13), ''), CHAR(10), ' '), '"', '') as label, REPLACE(REPLACE(REPLACE(causeCategory, CHAR(13), ''), CHAR(10), ' '), '"', '') as value from ${targetTable} where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and year(dateHappen) = ${Year} and causeCategory is not null and causeCategory != '' ${modelCondition}`
      : "undefined",
    type + factory + Model,
  );

  return { NGCategoryList };
}
export function useNGCategoryVisualize({
  factory,
  type,
  Model,
  NGCategory,
  Year,
}: {
  factory: string | undefined;
  type: TDefect;
  Model: string;
  NGCategory: string;
  Year: string;
}) {
  let targetTable = TL_VIEW_ASSY_Investigation;

  if (factory === "TL" && type === "PCB Defect") {
    targetTable = TL_VIEW_PCB_Investigation;
  } else if (factory === "TS" && type === "ASSY Defect") {
    targetTable = TS_VIEW_ASSY_Investigation;
  } else if (factory === "TS" && type === "PCB Defect") {
    targetTable = TS_VIEW_PCB_Investigation;
  }

  const modelCondition = `${Model ? ` and Model = '${Model}'` : ""}`;
  const NGCategoryCondition = `${NGCategory ? ` and causeCategory = '${NGCategory}'` : ""}`;

  const { isLoading, data: NGCategoryVisualize } = useOtherData<
    TVisualizeNGCategory[]
  >(
    "NGCategoryVisualize",
    factory
      ? `select distinct causeCategory as label, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 1 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Jan, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 2 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Feb, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 3 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Mar, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 4 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Apr, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 5 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as May, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 6 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Jun, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 7 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Jul, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 8 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Aug, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 9 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Sep, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 10 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Oct, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 11 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Nov, 
    (select count (*) from ${targetTable} b where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and a.causeCategory = b.causeCategory and month(dateHappen) = 12 and year(dateHappen) = ${Year} ${modelCondition} ${NGCategoryCondition}) as Dec
    from ${targetTable} a where dateHappen is not null and dateHappen != '' and isDate(dateHappen) = 1 and causeCategory is not null ${modelCondition} ${NGCategoryCondition}`
      : "undefined",
    factory + type + Model + NGCategory + Year,
  );

  return { NGCategoryVisualize };
}

export function useRemainVisualize({
  factory,
}: {
  factory: string | undefined;
}): any {
  const targetTableASSY =
    factory === "TL" ? TL_VIEW_ASSY_Investigation : TS_VIEW_ASSY_Investigation;
  const targetTablePCB =
    factory === "TL" ? TL_VIEW_PCB_Investigation : TS_VIEW_PCB_Investigation;

  const { data: remainVisualize } = useOtherData(
    "remainVisualize",
    `SELECT
      'ASSY' AS label,
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTableASSY}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate_2 IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -1, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -2, GETDATE())) AS [>1w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTableASSY}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate_2 IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -2, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -3, GETDATE())) AS [>2w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTableASSY}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate_2 IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -3, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -4, GETDATE())) AS [>3w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTableASSY}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate_2 IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -4, GETDATE())) AS [>4w]
    UNION
    SELECT
      'PCB' AS label,
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTablePCB}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -1, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -2, GETDATE())) AS [>1w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTablePCB}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -2, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -3, GETDATE())) AS [>2w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTablePCB}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -3, GETDATE()) AND PE2_receiveDate >= DATEADD(WEEK, -4, GETDATE())) AS [>3w],
      (SELECT COUNT(DISTINCT id) FROM [PCBDefect].[dbo].[${targetTablePCB}] WHERE PE2_receiveDate IS NOT NULL AND PCB_receiveDate IS NULL AND status LIKE '%Wait%' AND PE2_receiveDate < DATEADD(WEEK, -4, GETDATE())) AS [>4w]
      `,
  );

  return { remainVisualize };
}

export const useStore = <T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F,
) => {
  const result = store(callback) as F;
  const [data, setData] = useState<F>();

  useEffect(() => {
    setData(result);
  }, [result]);

  return data;
};

export default useStore;

export const useOpenModal = (callback?: () => void) => {
  const [openModal, setOpenModal] = useState(false);

  const onModalChange = () => {
    setOpenModal(!openModal);

    if (!callback) {
      return;
    }

    callback();
  };

  return { openModal, setOpenModal, onModalChange };
};

// export function useFilePreview(
//   file: any,
//   activeItem: TInvestigationItem | null,
// ) {
//   const [imgPreviewSrc, setImgPreviewSrc] = useState<string | null>(null);

//   useEffect(() => {
//     if (file && file[0]) {
//       const newUrl = URL.createObjectURL(file[0]);

//       if (newUrl !== imgPreviewSrc) {
//         setImgPreviewSrc(newUrl);
//       }
//     } else if (activeItem && activeItem.NGImage) {
//       setImgPreviewSrc(`/${DOMAIN_NAME}/images/${activeItem.NGImage}`);
//     } else {
//       setImgPreviewSrc(null);
//     }
//   }, [file, activeItem]);

//   return { imgPreviewSrc };
// }

export function useExt(codeList: TCodeList[]) {
  const { data: ExtList } = useOtherData<TExt[]>(
    "EXTList",
    getQueryExt(codeList),
  );

  return { ExtList };
}

export function useInvestigationItemsContext() {
  const context = useContext(InvestigationItemsContext);
  if (!context) {
    throw new Error(
      "useInvestigationItemsContext must be used within a InvestigationItemsContextProvider",
    );
  }
  return context;
}

export function useAdminContext() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error(
      "useAdminContext must be used within a AdminContextProvider",
    );
  }
  return context;
}

export function useExportContext() {
  const context = useContext(ExportContext);
  if (!context) {
    throw new Error(
      "useExportContext must be used within a ExportContextProvider",
    );
  }
  return context;
}
