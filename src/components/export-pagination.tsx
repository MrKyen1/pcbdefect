import { useExportContext } from "@/lib/hooks";
import React from "react";
import { Button } from "./ui/button";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { RESULTS_PER_PAGE } from "@/lib/constants";

export default function ExportPagination() {
  const { currentPage, handleSetPage, investigationItemsExportQty, isLoading } =
    useExportContext();

  return (
    <div className="flex items-center justify-end space-x-2 py-4">
      {currentPage !== 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            handleSetPage("prev");
          }}
          className="flex items-center gap-x-2"
          disabled={isLoading}
        >
          <ArrowLeftIcon size={16} /> Page {currentPage}
        </Button>
      )}
      {investigationItemsExportQty &&
        investigationItemsExportQty[0].totalQty / RESULTS_PER_PAGE >
          currentPage + 1 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              handleSetPage("next");
            }}
            className="flex items-center gap-x-2"
            disabled={isLoading}
          >
            Page {currentPage + 2} <ArrowRightIcon size={16} />
          </Button>
        )}
    </div>
  );
}
