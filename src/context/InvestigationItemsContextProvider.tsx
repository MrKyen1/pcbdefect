"use client";

import {
  ASSY_STATUS,
  PCB_ASSY_STATUS,
  PCB_PCB_STATUS,
  PE2_STATUS,
  RESULTS_PER_PAGE,
  TL_ASSY_Investigation_L1,
  TL_ASSY_Investigation_L2,
  TL_PCB_Investigation_L1,
  TL_PCB_Investigation_L2,
  TS_ASSY_Investigation_L1,
  TS_ASSY_Investigation_L2,
  TS_PCB_Investigation_L1,
  TS_PCB_Investigation_L2,
  defaultStatus,
} from "@/lib/constants";
import useStore, {
  useCauseCategory,
  useInvestigationItems,
  useLine,
  useModel,
  useResponsibleProcess,
  useUnit,
  useUnitNo,
} from "@/lib/hooks";
import {
  ASSYInfoSchema,
  PCBInfoSchema,
  PageDirection,
  TASSYType,
  TComboBox,
  TDefect,
  TInvestigationItem,
  TInvestigationItemSearch,
  TPage,
  investigationSchema,
} from "@/lib/types";
import {
  addItemsASSY,
  addItemsPCB,
  deleteItemsASSY,
  deleteItemsPCB,
  fetchQuery,
  getDataOtherButtons,
  getDataSubmitButtons,
  processedText,
  returnItemsASSY,
  returnItemsASSY1st,
  returnItemsPCB,
  reviseItemsASSY,
  reviseItemsPCB,
} from "@/lib/utils";
import { useUserInfoStore } from "@/store/user-store";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { z } from "zod";

type TInvestigationItemContext = {
  needDiscard: boolean;
  pageType: TPage;
  type: TDefect;
  assyType: TASSYType;
  unitList: TComboBox[] | undefined;
  unitNoList: TComboBox[] | undefined;
  lineList: TComboBox[] | undefined;
  modelList: TComboBox[] | undefined;
  filterStatusList: TComboBox[];
  isLoading: boolean;
  investigationItems: TInvestigationItem[] | undefined;
  investigationItemsFilteredAndSliced: TInvestigationItem[];
  totalNumberOfFilteredItems: number;
  filterStatus: string;
  activeItem: TInvestigationItem | null;
  currentPage: number;
  totalNumberOfFilteredPages: number;
  causeCategory: TComboBox[] | undefined;
  responsibleProcess: TComboBox[] | undefined;
  handleActiveASSYType: (type: TASSYType) => void;
  handleActiveId: (activeId: string) => void;
  handleChangePage: (direction: PageDirection) => void;
  handleSearchInvestigationItems: (form: TInvestigationItemSearch) => void;
  handleResetInvestigationItems: () => void;
  handleFilterStatus: (Status: string) => void;
  handleTriggerOtherButtons: () => Promise<void>;
  handleTriggerSubmitButtons: (
    form: z.infer<typeof investigationSchema>,
  ) => Promise<void>;
  handleAddPCB: (form: z.infer<typeof PCBInfoSchema>) => Promise<void>;
  handleRevisePCB: (form: z.infer<typeof PCBInfoSchema>) => Promise<void>;
  handleReturnPCB: (form: z.infer<typeof PCBInfoSchema>) => Promise<void>;
  handleDeletePCB: (form: z.infer<typeof PCBInfoSchema>) => Promise<void>;
  handleAddASSY: (form: z.infer<typeof ASSYInfoSchema>) => Promise<void>;
  handleReviseASSY: (form: z.infer<typeof ASSYInfoSchema>) => Promise<void>;
  handleReturnASSY: (form: z.infer<typeof ASSYInfoSchema>) => Promise<void>;
  handleDeleteASSY: (form: z.infer<typeof ASSYInfoSchema>) => Promise<void>;
  handleActiveNeedIFC: () => void;
};

export const InvestigationItemsContext =
  createContext<TInvestigationItemContext | null>(null);

export default function InvestigationContextProvider({
  pageType,
  type,
  children,
}: {
  pageType: TPage;
  type: TDefect;
  children: React.ReactNode;
}) {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const [investigationItemsRef, setInvestigationItemsRef] = useState<
    TInvestigationItem[] | undefined
  >(undefined);
  const [assyType, setASSYType] = useState<TASSYType>("All");
  const [refresh, setRefresh] = useState(false);
  const [needDiscard, setNeedDiscard] = useState(false);
  const { unitList } = useUnit(pageType, userInfo?.factory, type);
  const { unitNoList } = useUnitNo(userInfo?.factory);
  const { lineList } = useLine(pageType, userInfo?.factory, type);
  const { modelList } = useModel(pageType, type, userInfo?.factory);
  const { causeCategory } = useCauseCategory(type, userInfo?.factory);
  const { responsibleProcess } = useResponsibleProcess(userInfo?.factory);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const filterStatusList: TComboBox[] = useMemo(() => {
    switch (pageType) {
      case "ASSY":
        return [defaultStatus, ...ASSY_STATUS];
      case "PCB":
        switch (type) {
          case "ASSY Defect":
            return [defaultStatus, ...PCB_ASSY_STATUS];
          case "PCB Defect":
            return [defaultStatus, ...PCB_PCB_STATUS];
        }
      case "PE2":
        return [defaultStatus, ...PE2_STATUS];
      default:
        return [defaultStatus];
    }
  }, [pageType, type]);

  // Search
  const [searchForm, setSearchForm] = useState<TInvestigationItemSearch>({
    isSearch: false,
    ID: "",
    QRCode: "",
    Model: "",
    unitNo: "",
    failCode: "",
  });
  const handleSearchInvestigationItems = useCallback(
    (form: TInvestigationItemSearch) => {
      setActiveId(null);
      setCurrentPage(1);
      setFilterStatus("All");
      setSearchForm({
        isSearch: true,
        ID: processedText(form.ID),
        QRCode: processedText(form.QRCode),
        Model: processedText(form.Model),
        unitNo: processedText(form.unitNo),
        failCode: processedText(form.failCode),
      });
    },
    [],
  );

  //Filter status
  const handleFilterStatus = useCallback((Status: string) => {
    setFilterStatus(Status);
    setActiveId(null);
    setCurrentPage(1);
  }, []);

  //Get data
  const { isLoading, investigationItems } = useInvestigationItems({
    pageType,
    type,
    assyType,
    searchForm,
    refresh,
    factory: userInfo?.factory,
  });

  useEffect(() => {
    setInvestigationItemsRef(investigationItems);
  }, [investigationItems]);

  const handleUpdateInvestigationItemsRef = useCallback(
    (data: TInvestigationItem, type: "insert" | "update" | "delete") => {
      const newInvestigationItemsRef =
        type === "update"
          ? [...investigationItemsRef!].map((item) => {
              if (item.ID === data.ID) {
                return {
                  ...item,
                  ...data,
                };
              }
              return item;
            })
          : type === "insert"
            ? [data].concat([...investigationItemsRef!])
            : [...investigationItemsRef!].filter((item) => item.ID !== data.ID);
      setInvestigationItemsRef(newInvestigationItemsRef);
    },
    [investigationItemsRef],
  );
  const investigationItemsDiscardFiltered = needDiscard
    ? (investigationItemsRef || []).filter(
        (item: TInvestigationItem) => item.returnTimes > 2,
      )
    : investigationItemsRef;
  const investigationItemsFiltered =
    filterStatus !== "All"
      ? investigationItemsDiscardFiltered!.filter(
          (item: TInvestigationItem) => item.Status === filterStatus,
        )
      : investigationItemsDiscardFiltered;
  const investigationItemsFilteredAndSliced = useMemo(
    () =>
      (investigationItemsFiltered || []).slice(
        currentPage * RESULTS_PER_PAGE - RESULTS_PER_PAGE,
        currentPage * RESULTS_PER_PAGE,
      ),
    [currentPage, investigationItemsFiltered],
  );

  // Reset page
  const handleResetInvestigationItems = useCallback(() => {
    setNeedDiscard(false);
    setActiveId(null);
    setCurrentPage(1);
    setFilterStatus("All");
    setSearchForm({
      isSearch: false,
      ID: "",
      QRCode: "",
      Model: "",
      unitNo: "",
      failCode: "",
    });
  }, []);

  // Handle active need IFC item
  const handleActiveNeedIFC = useCallback(() => {
    setNeedDiscard((prev) => !prev);
  }, []);

  // Active item
  const handleActiveId = useCallback((activeId: string) => {
    setActiveId(activeId);
  }, []);
  const activeItem =
    investigationItemsFilteredAndSliced?.filter(
      (item) => item.ID === activeId,
    )[0] || null;

  // Pagination
  const totalNumberOfFilteredItems = investigationItemsFiltered?.length || 0;
  const totalNumberOfFilteredPages =
    totalNumberOfFilteredItems / RESULTS_PER_PAGE;
  const handleChangePage = useCallback((direction: PageDirection) => {
    if (direction === "next") {
      setCurrentPage((prev) => prev + 1);
      setActiveId(null);
    } else if (direction === "previous") {
      setCurrentPage((prev) => prev - 1);
      setActiveId(null);
    }
  }, []);

  // Active ASSY type (Normal | Line out)
  const handleActiveASSYType = useCallback(
    (type: TASSYType) => {
      if (type === assyType) return;
      setCurrentPage(1);
      setActiveId(null);
      setFilterStatus("All");
      setASSYType(type);
      setSearchForm({
        isSearch: false,
        ID: "",
        QRCode: "",
        Model: "",
        unitNo: "",
        failCode: "",
      });
    },
    [assyType],
  );

  //Trigger update data with submitButton (!otherButtons)
  const handleTriggerSubmitButtons = useCallback(
    async (form: z.infer<typeof investigationSchema>) => {
      // if (pageType === "PE2") {
      //   if (
      //     form.causeCategory.includes("(Pic)") &&
      //     !form.NGImageFile &&
      //     activeItem.Status === PE2_STATUS[1].value
      //   ) {
      //     toast.error("Failed!", {
      //       description: `${form.causeCategory} require Image.`,
      //       duration: 3000,
      //     });
      //     return;
      //   }
      // }

      const actionConfirm = window.confirm(
        "Are you absolutely sure? Don't worry! You can revise result after submit.",
      );

      if (!actionConfirm) return;

      //@ts-ignore
      const submitType = event?.submitter.innerHTML;
      const { finalUpdateQuery, updateData, insertQuery } =
        getDataSubmitButtons({
          form,
          type,
          activeItem,
          currentUser: userInfo?.fullName ? userInfo?.fullName : null,
          factory: userInfo!.factory,
          //@ts-ignore
          isUpdateRepair: submitType === "Update repair information",
        });

      const updateResult = await fetchQuery({
        queryType: "execute",
        query: finalUpdateQuery,
      });

      if (updateResult?.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("update result: ", updateResult);
        setRefresh((prev) => !prev);
        return;
      }

      // START - Because of changing count method, only investigation from PE2 is recorded, so i created a another table to record all investigation from all department for history tracing if needed.
      const insertResult = await fetchQuery({
        queryType: "execute",
        query: insertQuery,
      });

      if (insertResult?.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("insert result: ", insertResult);
      }
      // END - Because of changing count method, only investigation from PE2 is recorded, so i created a another table to record all investigation from all department for history tracing if needed.

      handleUpdateInvestigationItemsRef(updateData, "update");

      toast.success("Success!", {
        description: "Result updated! Please continue.",
        duration: 3000,
      });
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef, type],
  );

  // Trigger update data with otherButton (!submitButtons)
  const handleTriggerOtherButtons = useCallback(async () => {
    const actionConfirm = window.confirm(
      "Are you sure? This action cannot be undone.",
    );

    if (!actionConfirm) return;

    const { finalUpdateQuery, updateData } = getDataOtherButtons({
      type,
      pageType,
      currentUser: userInfo?.fullName ? userInfo?.fullName : null,
      activeItem,
      factory: userInfo!.factory,
    });

    const updateResult = await fetchQuery({
      queryType: "execute",
      query: finalUpdateQuery,
    });

    if (updateResult?.errCode !== 0) {
      toast.error("Failed!", {
        description: "Something wrong happen! Please contact TIM for support.",
        duration: 3000,
      });
      console.log("update result: ", updateResult);
      setRefresh((prev) => !prev);
      return;
    }

    handleUpdateInvestigationItemsRef(updateData, "update");

    toast.success("Success!", {
      description: "Result updated! Please continue.",
      duration: 3000,
    });
  }, [userInfo, activeItem, handleUpdateInvestigationItemsRef, pageType, type]);

  // Trigger Add Item PCB
  const handleAddPCB = useCallback(
    async (form: z.infer<typeof PCBInfoSchema>) => {
      const confirmAdd = window.confirm("Are you sure to add this new item?");

      if (!confirmAdd) return;

      const { insertQuery } = addItemsPCB({
        form,
        currentUser: userInfo?.fullName ? userInfo?.fullName : null,
        factory: userInfo!.factory,
      });

      const insertResult = await fetchQuery({
        queryType: "execute",
        query: insertQuery,
      });

      if (insertResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("insert result: ", insertResult);
        return;
      }

      const newDataQuery = `select top 1 * from ${userInfo?.factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1} where concat(Model, Station, failCode, Unit, Line) = N'${form.Model}${form.Station}${form.failCode}${form.Unit}${form.Line}' order by ID desc`;

      const newData = await fetchQuery({
        queryType: "select",
        query: newDataQuery,
      });

      handleUpdateInvestigationItemsRef(newData[0], "insert");
      setActiveId(newData[0].ID);

      toast.success("Success!", {
        description: "Item added! Please get Item ID and continue.",
        duration: 3000,
      });
    },
    [userInfo, handleUpdateInvestigationItemsRef],
  );
  // Trigger Revise Item PCB
  const handleRevisePCB = useCallback(
    async (form: z.infer<typeof PCBInfoSchema>) => {
      const confirmRevise = window.confirm("Are you sure to revise this item?");

      if (!confirmRevise) return;

      const { reviseQuery } = reviseItemsPCB({
        form,
        currentUser: userInfo?.fullName ? userInfo?.fullName : null,
        activeItem,
        factory: userInfo!.factory,
      });

      const reviseResult = await fetchQuery({
        queryType: "execute",
        query: reviseQuery,
      });

      if (reviseResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("revise result: ", reviseResult);
        return;
      }

      const newDataQuery = `select * from ${activeItem.returnTimes === 1 ? (userInfo?.factory === "TL" ? TL_PCB_Investigation_L1 : TS_PCB_Investigation_L1) : userInfo?.factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2} where returnTimes = ${activeItem.returnTimes} and ID = ${activeItem.ID}`;

      const newData = await fetchQuery({
        queryType: "select",
        query: newDataQuery,
      });

      handleUpdateInvestigationItemsRef(newData[0], "update");

      toast.success("Success!", {
        description: "Item revised! Please continue.",
        duration: 3000,
      });
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef],
  );
  // Trigger Return Item PCB
  const handleReturnPCB = useCallback(
    async (form: z.infer<typeof PCBInfoSchema>) => {
      const confirmReturn = window.confirm("Are you sure to return this item?");

      if (!confirmReturn) return;

      const factory = userInfo!.factory;

      if (!activeItem.PE2_receiveDate) {
        const query = `update ${factory === "TL" ? (activeItem.returnTimes === 1 ? TL_PCB_Investigation_L1 : TL_PCB_Investigation_L2) : activeItem.returnTimes === 1 ? TS_PCB_Investigation_L1 : TS_PCB_Investigation_L2} set Status = '${PE2_STATUS[0].value}' where ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

        const returnResult = await fetchQuery({ queryType: "execute", query });

        if (returnResult.errCode !== 0) {
          toast.error("Failed!", {
            description:
              "Something wrong happen! Please contact TIM for support.",
            duration: 3000,
          });
          console.log("return result: ", returnResult);
          return;
        }

        handleUpdateInvestigationItemsRef(
          { ...activeItem, Status: PE2_STATUS[0].value },
          "update",
        );

        toast.success("Success!", {
          description: "Item returned! Please continue.",
          duration: 3000,
        });
      } else {
        const { returnQuery1, returnQuery2 } = returnItemsPCB({
          form,
          currentUser: userInfo?.fullName ? userInfo?.fullName : null,
          activeItem,
          factory,
        });

        const [returnResult1, returnResult2] = await Promise.all([
          fetchQuery({
            queryType: "execute",
            query: returnQuery1,
          }),
          fetchQuery({
            queryType: "execute",
            query: returnQuery2,
          }),
        ]);

        if (returnResult1.errCode !== 0 || returnResult1.errCode !== 0) {
          toast.error("Failed!", {
            description:
              "Something wrong happen! Please contact TIM for support.",
            duration: 3000,
          });
          console.log("return result 1: ", returnResult1);
          console.log("return result 2: ", returnResult2);
          return;
        }

        const newDataQuery = `select top 1 * from ${userInfo?.factory === "TL" ? TL_PCB_Investigation_L2 : TS_PCB_Investigation_L2} where ID = ${activeItem.ID} order by returnTimes desc`;

        const newData = await fetchQuery({
          queryType: "select",
          query: newDataQuery,
        });

        handleUpdateInvestigationItemsRef(newData[0], "update");

        toast.success("Success!", {
          description: "Item returned! Please continue.",
          duration: 3000,
        });
      }
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef],
  );
  // Trigger Delete Item PCB
  const handleDeletePCB = useCallback(
    async (form: z.infer<typeof PCBInfoSchema>) => {
      const confirmReturn = window.confirm(
        "Are you sure to delete this item? This action cannot be undone.",
      );

      if (!confirmReturn) return;

      const { deleteQuery } = deleteItemsPCB({
        activeItem,
        factory: userInfo!.factory,
      });

      const deleteResult = await fetchQuery({
        queryType: "execute",
        query: deleteQuery,
      });

      if (deleteResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("delete result: ", deleteResult);
        return;
      }

      handleUpdateInvestigationItemsRef(activeItem, "delete");
      setActiveId(null);

      toast.success("Success!", {
        description: "Item deleted! Please continue.",
        duration: 3000,
      });
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef],
  );

  // Trigger Add Item ASSY
  const handleAddASSY = useCallback(
    async (form: z.infer<typeof ASSYInfoSchema>) => {
      const confirmAdd = window.confirm("Are you sure to add this new item?");

      if (!confirmAdd) return;

      const { insertQuery } = addItemsASSY({
        form,
        currentUser: userInfo?.fullName ? userInfo?.fullName : null,
        factory: userInfo!.factory,
      });

      const insertResult = await fetchQuery({
        queryType: "execute",
        query: insertQuery,
      });

      if (insertResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("insert result: ", insertResult);
        return;
      }

      const newDataQuery = `select top 1 * from ${userInfo?.factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1} where concat(Model, Station, failCode, Unit, Line) = N'${form.Model}${form.Station}${form.failCode}${form.Unit}${form.Line}' order by ID desc`;

      const newData = await fetchQuery({
        queryType: "select",
        query: newDataQuery,
      });

      handleUpdateInvestigationItemsRef(newData[0], "insert");
      setActiveId(newData[0].ID);

      toast.success("Success!", {
        description: "Item added! Please get Item ID and continue.",
        duration: 3000,
      });
    },
    [userInfo, handleUpdateInvestigationItemsRef],
  );
  // Trigger Revise Item ASSY
  const handleReviseASSY = useCallback(
    async (form: z.infer<typeof ASSYInfoSchema>) => {
      const confirmRevise = window.confirm("Are you sure to revise this item?");

      if (!confirmRevise) return;

      const { reviseQuery } = reviseItemsASSY({
        form,
        currentUser: userInfo?.fullName ? userInfo?.fullName : null,
        activeItem,
        factory: userInfo!.factory,
      });

      const reviseResult = await fetchQuery({
        queryType: "execute",
        query: reviseQuery,
      });

      if (reviseResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("revise result: ", reviseResult);
        return;
      }

      const newDataQuery = `select * from ${activeItem.returnTimes === 1 ? (userInfo?.factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1) : userInfo?.factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2} where returnTimes = ${activeItem.returnTimes} and ID = ${activeItem.ID}`;

      const newData = await fetchQuery({
        queryType: "select",
        query: newDataQuery,
      });

      handleUpdateInvestigationItemsRef(newData[0], "update");

      toast.success("Success!", {
        description: "Item revised! Please continue.",
        duration: 3000,
      });
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef],
  );
  // Trigger Return Item ASSY
  const handleReturnASSY = useCallback(
    async (form: z.infer<typeof ASSYInfoSchema>) => {
      const confirmReturn = window.confirm("Are you sure to return this item?");

      if (!confirmReturn) return;

      const factory = userInfo!.factory;

      if (!activeItem.PE2_receiveDate) {
        // const query = `update ${factory === "TL" ? (activeItem.returnTimes === 1 ? TL_ASSY_Investigation_L1 : TL_ASSY_Investigation_L2) : activeItem.returnTimes === 1 ? TS_ASSY_Investigation_L1 : TS_ASSY_Investigation_L2} set Status = '${pageType === "ASSY" ? ASSY_STATUS[0].value : PE2_STATUS[0].value}',  where ID = ${activeItem.ID} and returnTimes = ${activeItem.returnTimes}`;

        const { query } = returnItemsASSY1st({
          pageType,
          form,
          currentUser: userInfo?.fullName ? userInfo?.fullName : null,
          activeItem,
          factory,
        });

        const returnResult = await fetchQuery({ queryType: "execute", query });

        if (returnResult.errCode !== 0) {
          toast.error("Failed!", {
            description:
              "Something wrong happen! Please contact TIM for support.",
            duration: 3000,
          });
          console.log("return result: ", returnResult);
          return;
        }

        const newDataQuery = `select * from ${userInfo?.factory === "TL" ? TL_ASSY_Investigation_L1 : TS_ASSY_Investigation_L1} where ID = ${activeItem.ID}`;

        const newData = await fetchQuery({
          queryType: "select",
          query: newDataQuery,
        });

        handleUpdateInvestigationItemsRef(newData[0], "update");

        // handleUpdateInvestigationItemsRef(
        //   {
        //     ...activeItem,
        //     Status:
        //       pageType === "ASSY" ? ASSY_STATUS[0].value : PE2_STATUS[0].value,
        //   },
        //   "update",
        // );

        toast.success("Success!", {
          description: "Item returned! Please continue.",
          duration: 3000,
        });
      } else {
        const { returnQuery1, returnQuery2 } = returnItemsASSY({
          pageType,
          form,
          currentUser: userInfo?.fullName ? userInfo?.fullName : null,
          activeItem,
          factory,
        });

        // console.log("🚀 ~ handleReturnASSY ~ returnQuery2:", returnQuery2);
        // console.log("🚀 ~ handleReturnASSY ~ returnQuery1:", returnQuery1);

        const [returnResult1, returnResult2] = await Promise.all([
          fetchQuery({
            queryType: "execute",
            query: returnQuery1,
          }),
          fetchQuery({
            queryType: "execute",
            query: returnQuery2,
          }),
        ]);

        if (returnResult1.errCode !== 0 || returnResult1.errCode !== 0) {
          toast.error("Failed!", {
            description:
              "Something wrong happen! Please contact TIM for support.",
            duration: 3000,
          });
          console.log("return result 1: ", returnResult1);
          console.log("return result 2: ", returnResult2);
          return;
        }

        const newDataQuery = `select top 1 * from ${userInfo?.factory === "TL" ? TL_ASSY_Investigation_L2 : TS_ASSY_Investigation_L2} where ID = ${activeItem.ID} order by returnTimes desc`;

        const newData = await fetchQuery({
          queryType: "select",
          query: newDataQuery,
        });

        handleUpdateInvestigationItemsRef(newData[0], "update");

        toast.success("Success!", {
          description: "Item returned! Please continue.",
          duration: 3000,
        });
      }
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef, pageType],
  );
  // Trigger Delete Item ASSY
  const handleDeleteASSY = useCallback(
    async (form: z.infer<typeof ASSYInfoSchema>) => {
      const confirmReturn = window.confirm(
        "Are you sure to delete this item? This action cannot be undone.",
      );

      if (!confirmReturn) return;

      const { deleteQuery } = deleteItemsASSY({
        activeItem,
        factory: userInfo!.factory,
      });

      const deleteResult = await fetchQuery({
        queryType: "execute",
        query: deleteQuery,
      });

      if (deleteResult.errCode !== 0) {
        toast.error("Failed!", {
          description:
            "Something wrong happen! Please contact TIM for support.",
          duration: 3000,
        });
        console.log("delete result: ", deleteResult);
        return;
      }

      handleUpdateInvestigationItemsRef(activeItem, "delete");
      setActiveId(null);

      toast.success("Success!", {
        description: "Item deleted! Please continue.",
        duration: 3000,
      });
    },
    [userInfo, activeItem, handleUpdateInvestigationItemsRef],
  );

  const contextValue = useMemo(
    () => ({
      needDiscard,
      pageType,
      type,
      assyType,
      unitList,
      unitNoList,
      lineList,
      modelList,
      filterStatusList,
      isLoading,
      investigationItems,
      totalNumberOfFilteredItems,
      investigationItemsFilteredAndSliced,
      currentPage,
      totalNumberOfFilteredPages,
      filterStatus,
      activeItem,
      causeCategory,
      responsibleProcess,
      handleActiveASSYType,
      handleActiveId,
      handleChangePage,
      handleSearchInvestigationItems,
      handleResetInvestigationItems,
      handleFilterStatus,
      handleTriggerOtherButtons,
      handleTriggerSubmitButtons,
      handleAddPCB,
      handleRevisePCB,
      handleReturnPCB,
      handleDeletePCB,
      handleAddASSY,
      handleReviseASSY,
      handleReturnASSY,
      handleDeleteASSY,
      handleActiveNeedIFC,
    }),
    [
      needDiscard,
      pageType,
      type,
      assyType,
      unitList,
      unitNoList,
      lineList,
      modelList,
      filterStatusList,
      isLoading,
      investigationItems,
      totalNumberOfFilteredItems,
      investigationItemsFilteredAndSliced,
      currentPage,
      totalNumberOfFilteredPages,
      filterStatus,
      activeItem,
      causeCategory,
      responsibleProcess,
      handleActiveASSYType,
      handleActiveId,
      handleChangePage,
      handleSearchInvestigationItems,
      handleResetInvestigationItems,
      handleFilterStatus,
      handleTriggerOtherButtons,
      handleTriggerSubmitButtons,
      handleAddPCB,
      handleRevisePCB,
      handleReturnPCB,
      handleDeletePCB,
      handleAddASSY,
      handleReviseASSY,
      handleReturnASSY,
      handleDeleteASSY,
      handleActiveNeedIFC,
    ],
  );

  return (
    <InvestigationItemsContext.Provider value={contextValue}>
      {children}
    </InvestigationItemsContext.Provider>
  );
}
