import { z } from "zod";

export const userSignInSchema = z.object({
  code: z.string().min(6, {
    message: "Code must be at least 6 characters",
  }),
  password: z.string().min(1, {
    message: "Password can not be empty",
  }),
});

export type TUserSignIn = z.infer<typeof userSignInSchema>;

export const userSignUpSchema = z.object({
  code: z.string().min(6, {
    message: "Code must be at least 6 characters.",
  }),
  password: z.string().min(1, {
    message: "Password can not be empty",
  }),
  fullName: z.string().min(1, {
    message: "Full name can not be empty",
  }),
  dept: z.string({
    required_error: "Please select a Dept",
  }),
  factory: z.string({
    required_error: "Please select a Factory",
  }),
});

export type TUserSignUp = z.infer<typeof userSignUpSchema>;

export type TUserInfo = {
  isLogin: boolean;
  code: string;
  fullName: string;
  dept: string;
  factory: string;
  levelGrade: number;
};

export const PCBInfoSchema = z.object({
  ID: z.any(),
  Model: z.string().min(1, {
    message: "Please select a NG Model",
  }),
  Unit: z.string().min(1, {
    message: "Please select a NG Unit",
  }),
  QRCode: z.string(),
  Line: z.string().min(1, {
    message: "Please select a NG Line",
  }),
  Station: z.string().min(1, {
    message: "Please select a NG Station",
  }),
  failCode: z.string().min(1, {
    message: "Please select a Fail code",
  }),
  unitNo: z.string(),
  Cavity: z.string(),
  failDescription: z.string(),
  techAnalyzation: z.string(),
  dateHappen: z.date({
    required_error: "Date happen is required",
  }),
});
// .refine((data) => data.Unit !== "Main" || data.QRCode.length === 16, {
//   message: "Main unit requires QR Code 16 characters",
//   path: ["QRCode"],
// });

export const ASSYInfoSchema = z
  .object({
    ID: z.any(),
    Model: z.string().min(1, {
      message: "Please select a NG Model",
    }),
    Unit: z.string().min(1, {
      message: "Please select a NG Unit",
    }),
    Line: z.string().min(1, {
      message: "Please select a NG Line",
    }),
    Station: z.string().min(1, {
      message: "Please select a NG Station",
    }),
    failCode: z.string().min(1, {
      message: "Please select a Fail code",
    }),
    unitNo: z.string(),
    machineSerial: z.string().trim().min(1, {
      message: "Machine serial cannot be empty",
    }),
    recheckPIC: z.string().trim().min(1, {
      message: "Recheck PIC cannot be empty",
    }),
    failDescription: z.string().trim().min(1, {
      message: "Fail description cannot be empty",
    }),
    dateHappen: z.date({
      required_error: "Date happen is required",
    }),
    isLineOut: z.string(),
    lineOut_investigationResult: z.string(),
    lineOut_PE2PIC: z.string(),
    noReturnPCB: z.boolean().default(false),
    ASSY_Investigation: z.string(),
  })
  .refine(
    (data) =>
      data.isLineOut !== "Line out" ||
      data.lineOut_investigationResult.length > 0,
    {
      message: "Line out item requires investigation result",
      path: ["lineOut_investigationResult"],
    },
  )
  .refine(
    (data) => data.isLineOut !== "Line out" || data.lineOut_PE2PIC.length > 0,
    {
      message: `Line out item requires PE2 PIC`,
      path: ["lineOut_PE2PIC"],
    },
  )
  .refine(
    (data) => data.noReturnPCB === false || data.ASSY_Investigation.length > 0,
    {
      message: `No return PCB item requires ASSY investigation result`,
      path: ["ASSY_Investigation"],
    },
  );

export const investigationSchema = z
  .object({
    repairResult: z.string(),
    repairDate: z.date().optional(),
    causeCategory: z.string().min(1, {
      message: "Please select cause category",
    }),
    NGLocation: z.string().min(1, {
      message: "Please select a NG Location",
    }),
    NGPartNo: z.string().min(1, {
      message: "Please select a NG Part no",
    }),
    NGPartName: z.string().min(1, {
      message: "Please select a NG Part name",
    }),
    causeDetail: z.string().trim().min(1, {
      message: "Cause detail can not be empty",
    }),
    responsibleProcess: z.string().min(1, {
      message: "Please select a responsible process PIC",
    }),
    slipNo: z.string(),
    Maker: z.string(),
    NGLot: z.string(),
    // NGImageFile: z.any(),
  })
  .refine(
    (data) =>
      data.responsibleProcess !== "PE2 (buy)" || data.slipNo.length === 12,
    {
      message: "PE2 (buy) requires Slip no with 12 characters",
      path: ["slipNo"],
    },
  );

export type TInvestigationItemSearch = {
  isSearch: boolean;
  ID: string;
  QRCode: string;
  Model: string;
  unitNo: string;
  failCode: string;
};

export type TInvestigationItem = {
  ID: string;
  QRCode: string | null;
  Status: string;
  returnTimes: number;
  Model: string;
  Unit: string;
  unitNo: string | null;
  Line: string;
  Station: string;
  failCode: string;
  failDescription: string | null;
  dateHappen: string;
  inputDate: string;
  PIC: string;
  PE2_receiveDate: string | null;
  PE2_receivePIC: string | null;
  causeCategory: string | null;
  causeDetail: string | null;
  NGLocation: string | null;
  NGPartNo: string | null;
  NGPartName: string | null;
  investigationDate: string | null;
  investigationPIC: string | null;
  responsibleProcess: string | null;
  slipNo: string | null;
  NGLot: string | null;
  Maker: string | null;
  isLineOut: string | null;
  repairResult: string | null;
  repairDate: string | null;
  //ASSY
  ASSY_Investigation?: string | null;
  lineOut_investigationResult?: string | null;
  lineOut_PE2PIC?: string | null;
  noReturnPCB?: boolean | null;
  recheckPIC?: string | null;
  machineSerial?: string | null;
  PCB_receiveDate_1?: string | null;
  PCB_receivePIC_1?: string | null;
  PCB_receiveDate_2?: string | null;
  PCB_receivePIC_2?: string | null;
  // NGImage?: string | null;
  //PCB
  techAnalyzation?: string | null;
  PCB_receiveDate?: string | null;
  PCB_receivePIC?: string | null;
  Cavity?: string | null;
};

export type PageDirection = "next" | "previous";

export type TDefect = "ASSY Defect" | "PCB Defect";

export type TComboBox = {
  label: string;
  value: string;
};

export type TASSYType = "All" | "Normal" | "Line out";

export type TPage = "ASSY" | "PCB" | "PE2" | "Setting" | "Export";

export type TQueryArgs = {
  pageType: string;
  type: TDefect;
  assyType: string;
  searchForm: TInvestigationItemSearch;
  refresh?: boolean;
  factory: string | undefined;
};

export type TInfoSubmit = "Add" | "Revise" | "Return";

export type TCodeList = {
  Name: string;
  Code: string;
};

export type TExt = {
  FullName: string;
  Code: string;
  Dept: string;
  Ext: string;
  Email: string;
};

export type TLocation = {
  Model: string;
  Unit: string;
  Location: string;
  partNo: string;
  partName: string;
};

export type TNGList = {
  Model: string;
  Station: string;
  failCode: string;
  Phenomenon: string;
  Process: string;
};

export type TCreateExcel = {
  fileName: string;
  excelSQL: string;
};

export type TExportExcel = {
  fileName: string;
};

export type TFetchQuery = {
  queryType: "select" | "execute";
  query: string;
  db?: string;
};

export const exportSchema = z.object({
  ID: z.string(),
  isLineOut: z.string(),
  QRCode: z.string(),
  Status: z.string(),
  returnTimes: z.string(),
  Model: z.string(),
  Unit: z.string(),
  dateHappen_From: z.date(),
  dateHappen_To: z.date(),
  PCB_receiveDate_1_From: z.date(),
  PCB_receiveDate_1_To: z.date(),
  PE2_receiveDate_From: z.date(),
  PE2_receiveDate_To: z.date(),
  investigationDate_From: z.date(),
  investigationDate_To: z.date(),
  PCB_receiveDate_2_From: z.date(),
  PCB_receiveDate_2_To: z.date(),
  machineSerial: z.string(),
});

export type TExportFilterIndex = {
  ID: string;
  isLineOut: string;
  QRCode: string;
  Status: string;
  returnTimes: string;
  Model: string;
  Unit: string;
  dateHappen_From: string;
  dateHappen_To: string;
  PCB_receiveDate_1_From: string;
  PCB_receiveDate_1_To: string;
  PE2_receiveDate_From: string;
  PE2_receiveDate_To: string;
  investigationDate_From: string;
  investigationDate_To: string;
  PCB_receiveDate_2_From: string;
  PCB_receiveDate_2_To: string;
  machineSerial: string;
};

export type TVisualizeLocation = {
  type: TDefect;
  model: string;
  unit: string;
  failCode: string;
  dateHappen_From: string;
  dateHappen_To: string;
  qty: string;
};

export const visualizeLocationSchema = z.object({
  type: z.string(),
  Model: z.string(),
  Unit: z.string(),
  failCode: z.string(),
  dateHappen_From: z.date(),
  dateHappen_To: z.date(),
  qty: z.string(),
});

export type TVisualizeNGCategory = {
  label: string;
  Jan: number;
  Feb: number;
  Mar: number;
  Apr: number;
  May: number;
  Jun: number;
  Jul: number;
  Aug: number;
  Sep: number;
  Oct: number;
  Nov: number;
  Dec: number;
};
export const visualizeNGCategorySchema = z.object({
  type: z.string(),
  Model: z.string(),
  NGCategory: z.string(),
  Year: z.string(),
});
