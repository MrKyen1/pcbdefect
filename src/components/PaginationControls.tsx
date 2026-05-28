import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import { PageDirection } from "../lib/types";
import { useInvestigationItemsContext } from "@/lib/hooks";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export default function PaginationControls() {
  const {
    currentPage,
    totalNumberOfFilteredItems,
    totalNumberOfFilteredPages,
    handleChangePage: onClick,
  } = useInvestigationItemsContext();

  return (
    <section
      className={cn(
        "relative flex h-11 items-center justify-between border-t px-4 py-2",
        {
          "justify-end": currentPage === 1,
        },
      )}
    >
      {currentPage > 1 && (
        <PaginationButton
          direction="previous"
          currentPage={currentPage}
          onClick={() => onClick("previous")}
        />
      )}
      <div className="absolute left-1/2 -translate-x-1/2">
        Total{" "}
        <span className="font-semibold">{totalNumberOfFilteredItems}</span>{" "}
        items
      </div>
      {currentPage < totalNumberOfFilteredPages && (
        <PaginationButton
          direction="next"
          currentPage={currentPage}
          onClick={() => onClick("next")}
        />
      )}
    </section>
  );
}

type PaginationButtonProps = {
  direction: PageDirection;
  currentPage: number;
  onClick: () => void;
};

function PaginationButton({
  direction,
  currentPage,
  onClick,
}: PaginationButtonProps) {
  return (
    <Button
      onClick={(e) => {
        onClick();
        e.currentTarget.blur();
      }}
      variant="secondary"
      size="sm"
      className="flex h-auto gap-x-2 py-1 focus-within:scale-95"
    >
      {direction === "previous" && (
        <>
          <ArrowLeftIcon />
          Page {currentPage - 1}
        </>
      )}
      {direction === "next" && (
        <>
          Page {currentPage + 1}
          <ArrowRightIcon />
        </>
      )}
    </Button>
  );
}
