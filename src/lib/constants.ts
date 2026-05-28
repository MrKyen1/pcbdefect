import { TComboBox } from "./types";

export const DOMAIN_NAME = "pcbdefect";

const START_YEAR = 2017;
const CURRENT_YEAR = new Date().getFullYear().toString();

export const YEAR_LIST: TComboBox[] = Array.from({
  length: +CURRENT_YEAR - START_YEAR + 1,
}).map((_, index) => ({
  label: (START_YEAR + index).toString(),
  value: (START_YEAR + index).toString(),
}));

export const RESULTS_PER_PAGE = 20;

export const EXPORT_ASSYColumns = [
  "ID",
  "Status",
  "returnTimes",
  "Model",
  "Unit",
  "unitNo",
  "Line",
  "Station",
  "failCode",
  "failDescription",
  "dateHappen",
  "ASSY_Investigation",
  "recheckPIC",
  "inputDate",
  "PIC",
  "PCB_receiveDate_1",
  "PCB_receivePIC_1",
  "PE2_receiveDate",
  "PE2_receivePIC",
  "causeCategory",
  "causeDetail",
  "NGLocation",
  "NGPartNo",
  "NGPartName",
  "investigationDate",
  "investigationPIC",
  "responsibleProcess",
  "PCB_receiveDate_2",
  "PCB_receivePIC_2",
  "machineSerial",
  "slipNo",
  "isLineOut",
  "lineOut_investigationResult",
  "lineOut_PE2PIC",
  "NGLot",
  "Maker",
  "repairResult",
  "repairDate",
  "noReturnPCB",
];

export const EXPORT_PCBColumns = [
  "ID",
  "Status",
  "returnTimes",
  "QRCode",
  "Model",
  "Unit",
  "Line",
  "Station",
  "failCode",
  "failDescription",
  "techAnalyzation",
  "dateHappen",
  "inputDate",
  "PIC",
  "PE2_receiveDate",
  "PE2_receivePIC",
  "causeCategory",
  "causeDetail",
  "NGLocation",
  "NGPartNo",
  "NGPartName",
  "investigationDate",
  "investigationPIC",
  "responsibleProcess",
  "PCB_receiveDate",
  "PCB_receivePIC",
  "Cavity",
  "unitNo",
  "slipNo",
  "NGLot",
  "Maker",
  "repairResult",
  "repairDate",
];

export const COLORS = [
  "#71c7e2",
  "#23afd6",
  "#d5b60d",
  "#e1ce60",
  "#ffb0b9",

  "#f19195",
  "#f59138",
  "#f6cfb8",
  "#b4dce1",
  "#b8de9a",

  "#eec151",
  "#f4ad84",
  "#f1815c",
  "#f16a40",
  "#71b578",

  "#bfe2d6",
  "#8ad1ba",
  "#cfa0be",
  "#ad5b8f",
  "#999fc1",

  "#c4c8db",
  "#d4dfe3",
  "#717fb6",
  "#3d4a81",
  "#ac90bb",

  "#815799",
  "#95d4a3",
  "#96d2cf",
  "#63b8b3",
  "#f9a2bf",

  "#fade7d",
  "#ef553c",
  "#589651",
  "#a4bf43",
  "#3e9399",

  "#df5970",
  "#508ab2",
  "#ecdcc5",
  "#d2cfc8",
  "#E3CCA9",

  "#FDB5B7",
  "#FEC7C5",
  "#FEDACB",
  "#FFF0D1",
  "#FCFED0",

  "#A8C8EB",
  "#D5E6E7",
  "#EAB3CE",
  "#FAE7EB",
  "#BFBAD9",

  "#94BDCF",
  "#C2DAE6",
  "#DAEBF2",
  "#B0DEED",
  "#80CCE3",
];

export const defaultStatus = { label: "All", value: "All" };

export const defaultNone: TComboBox = { label: "None", value: "None" };

export const itemTypeList: TComboBox[] = [
  { label: "Normal", value: "Normal" },
  { label: "Line out", value: "Line out" },
];

export const defectTypeList: TComboBox[] = [
  { label: "ASSY Defect", value: "ASSY Defect" },
  { label: "PCB Defect", value: "PCB Defect" },
];

export const cavityList = Array.from(
  { length: 50 },
  (_, index) => index + 1,
).map((num) => ({ label: num.toString(), value: num.toString() }));

export const PE2_STATUS: TComboBox[] = [
  { label: "Wait PE2 receive", value: "Wait PE2 receive" },
  { label: "Wait PE2 investigate", value: "Wait PE2 investigate" },
  { label: "Wait PCB receive from PE2", value: "Wait PCB receive from PE2" },
  { label: "Wait discard IFC", value: "Wait discard IFC" },
];

export const ASSY_STATUS: TComboBox[] = [
  // { label: "Wait PDC2 receive", value: "Wait PDC2 receive" },
  { label: "Wait PCB receive from ASSY", value: "Wait PCB receive from ASSY" },
];

export const PCB_ASSY_STATUS: TComboBox[] = [
  { label: "Wait PCB receive from ASSY", value: "Wait PCB receive from ASSY" },
  { label: "Wait PCB action", value: "Wait PCB action" },
  { label: "Wait PCB receive from PE2", value: "Wait PCB receive from PE2" },
  { label: "Wait PE2 receive", value: "Wait PE2 receive" },
  // { label: "Wait PCB repair", value: "Wait PCB repair" },
];

export const PCB_PCB_STATUS: TComboBox[] = [
  { label: "Wait PCB action", value: "Wait PCB action" },
  { label: "Wait PCB receive from PE2", value: "Wait PCB receive from PE2" },
  { label: "Wait PE2 receive", value: "Wait PE2 receive" },
  // { label: "Wait PCB repair", value: "Wait PCB repair" },
];

export const EXPORT_ASSY_STATUS: TComboBox[] = [
  { label: "Wait PCB receive from ASSY", value: "Wait PCB receive from ASSY" },
  { label: "Wait PCB action", value: "Wait PCB action" },
  { label: "Wait PE2 receive", value: "Wait PE2 receive" },
  { label: "Wait PE2 investigate", value: "Wait PE2 investigate" },
  { label: "Wait PCB receive from PE2", value: "Wait PCB receive from PE2" },
  // { label: "Wait PCB repair", value: "Wait PCB repair" },
  { label: "Return PE2", value: "Return PE2" },
  { label: "Complete", value: "Complete" },
  { label: "Wait discard IFC", value: "Wait discard IFC" },
];

export const EXPORT_PCB_STATUS: TComboBox[] = [
  { label: "Wait PCB action", value: "Wait PCB action" },
  { label: "Wait PE2 receive", value: "Wait PE2 receive" },
  { label: "Wait PE2 investigate", value: "Wait PE2 investigate" },
  { label: "Wait PCB receive from PE2", value: "Wait PCB receive from PE2" },
  // { label: "Wait PCB repair", value: "Wait PCB repair" },
  { label: "Return PE2", value: "Return PE2" },
  { label: "Complete", value: "Complete" },
  { label: "Wait discard IFC", value: "Wait discard IFC" },
];

export const comboBoxSplitCharacter = "\\";

// export const BASE_URL: string = "http://10.0.108.10/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//10.0.108.10/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//10.0.108.10/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.0.108.10/Website/PCBDefect/images";

// export const BASE_URL: string = "http://10.255.153.207/api_new/haiapi";
// export const DOCS_PATH_EXPORT =
//   "//10.255.153.207/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD =
//   "//10.255.153.207/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.255.153.207/Website/PCBDefect/images";

export const BASE_URL: string = "http://cvn-veng/api_new/haiapi";
export const DOCS_PATH_EXPORT = "//cvn-veng/Code/PCBDefect/docs/Export";
export const DOCS_PATH_UPLOAD = "//cvn-veng/Code/PCBDefect/docs/Upload";
export const DOCS_PATH_IMAGE = "//cvn-veng/Code/PCBDefect/images";

export const UserInformationTable = "User_Info";

export const TL_PCB_Investigation = "TL_PCB_Investigation";
export const TL_PCB_Investigation_L1 = "TL_PCB_Investigation_L1";
export const TL_PCB_Investigation_L2 = "TL_PCB_Investigation_L2";
export const TL_ASSY_Investigation = "TL_ASSY_Investigation";
export const TL_ASSY_Investigation_L1 = "TL_ASSY_Investigation_L1";
export const TL_ASSY_Investigation_L2 = "TL_ASSY_Investigation_L2";
export const TL_VIEW_ASSY_Investigation = "TL_View_ASSY_Investigation";
export const TL_VIEW_PCB_Investigation = "TL_View_PCB_Investigation";
export const TL_SettingInvestigation = "TL_Setting_Investigation";
export const TL_Location = "TL_Location";
export const TL_NGList = "TL_NGList";

export const TS_PCB_Investigation = "TS_PCB_Investigation";
export const TS_PCB_Investigation_L1 = "TS_PCB_Investigation_L1";
export const TS_PCB_Investigation_L2 = "TS_PCB_Investigation_L2";
export const TS_ASSY_Investigation = "TS_ASSY_Investigation";
export const TS_ASSY_Investigation_L1 = "TS_ASSY_Investigation_L1";
export const TS_ASSY_Investigation_L2 = "TS_ASSY_Investigation_L2";
export const TS_VIEW_ASSY_Investigation = "TS_View_ASSY_Investigation";
export const TS_VIEW_PCB_Investigation = "TS_View_PCB_Investigation";
export const TS_SettingInvestigation = "TS_Setting_Investigation";
export const TS_Location = "TS_Location";
export const TS_NGList = "TS_NGList";
