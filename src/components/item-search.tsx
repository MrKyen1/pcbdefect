import { Button } from "./ui/button";
import { useForm } from "react-hook-form";
import { TInvestigationItemSearch } from "@/lib/types";
import { Form } from "./ui/form";
import InputForm from "./input-form";
import { DialogFooter } from "./ui/dialog";
import { useInvestigationItemsContext } from "@/lib/hooks";
import { Search } from "lucide-react";

export default function ItemSearch() {
  const { type, handleSearchInvestigationItems, isLoading } =
    useInvestigationItemsContext();

  const form = useForm<TInvestigationItemSearch>({
    defaultValues: {
      ID: "",
      QRCode: "",
      Model: "",
      unitNo: "",
      failCode: "",
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSearchInvestigationItems)}
        className="flex items-center gap-x-2"
      >
        <InputForm
          control={form.control}
          name="ID"
          placeholder="ID..."
          width="5rem"
        />
        {type === "PCB Defect" && (
          <InputForm
            control={form.control}
            name="QRCode"
            placeholder="QR Code..."
            width="10rem"
          />
        )}
        <InputForm
          control={form.control}
          name="Model"
          placeholder="Model..."
          width="5rem"
        />
        <InputForm
          control={form.control}
          name="unitNo"
          placeholder="Unit no..."
          width="8rem"
        />
        <InputForm
          control={form.control}
          name="failCode"
          placeholder="Fail code..."
          width="6rem"
        />
        <DialogFooter>
          <Button
            size="sm"
            className="flex items-center gap-x-2"
            disabled={isLoading}
          >
            {isLoading && <div className="loader"></div>}
            <Search size={16} />
            Search
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
