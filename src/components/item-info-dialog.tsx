import { Pencil } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { useInvestigationItemsContext, useOpenModal } from "@/lib/hooks";
import RefreshButton from "./refresh-button";

export default function ItemInfoDialog({
  isToPCB,
  type,
  form,
  children,
  callback,
}: {
  isToPCB?: boolean;
  type: string;
  form: any;
  children: React.ReactNode;
  callback: () => void;
}) {
  const { handleActiveId } = useInvestigationItemsContext();
  const { openModal, onModalChange } = useOpenModal(() => form.reset());

  return (
    <Dialog open={openModal} onOpenChange={onModalChange}>
      <DialogTrigger asChild>
        {type === "Add" ? (
          <Button size="sm" onClick={() => handleActiveId("clear")}>
            + Add item
          </Button>
        ) : type === "Revise" ? (
          <Pencil size={14} className="transition hover:text-primary" />
        ) : (
          <Button variant="outline" size="sm">
            {isToPCB ? "Return to PCB" : "Return to PE2"}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="w-fit max-w-none">
        <DialogHeader>
          <DialogTitle>
            <div className="-mt-2 flex items-center gap-x-2">
              {type === "Add" ? (
                <p>Add new item</p>
              ) : type === "Revise" ? (
                <p>Revise item</p>
              ) : (
                <p>Return item</p>
              )}
              <div className="-mt-1">
                <RefreshButton callback={callback} buttonSize={18} />
              </div>
            </div>
          </DialogTitle>
          <DialogDescription className="w-fit">
            {type === "Add" ? (
              <>Enter item information below. Click Add when you're done.</>
            ) : type === "Revise" ? (
              <>
                Enter revise information below. Click Revise when you're done.
              </>
            ) : (
              <>
                Enter return information below. Click Return when you're done.
              </>
            )}
            <span className="block text-red-500">
              *Nếu bạn không tìm thấy thông tin để lựa chọn thì hãy contact với
              PE2 members (G4 up) để họ giúp bạn thêm thông tin bạn cần vào nhé.
            </span>
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
