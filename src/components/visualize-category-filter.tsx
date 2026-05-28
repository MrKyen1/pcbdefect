import React from "react";
import RefreshButton from "./refresh-button";
import { Form } from "./ui/form";
import ComboboxForm from "./combobox-form";
import { YEAR_LIST, defectTypeList } from "@/lib/constants";
import { TComboBox } from "@/lib/types";

export default function VisualizeCategoryFilter({
  form,
  title,
  modelList,
  NGCategoryList,
  handleResetForm,
  handleSelectModel,
  handleSelectYear,
}: {
  form: any;
  title: string;
  NGCategoryList: TComboBox[] | undefined;
  modelList: TComboBox[] | undefined;
  handleResetForm: () => void;
  handleSelectModel: () => void;
  handleSelectYear: () => void;
}) {
  return (
    <section className="w-96 space-y-1.5 rounded-lg border bg-card p-6 shadow">
      <h2 className="flex items-center gap-x-2 text-2xl font-semibold leading-none tracking-tight">
        {title}
        <RefreshButton callback={handleResetForm} />
      </h2>
      <h3 className="text-muted-foreground">
        Please use the below filter for your visualization.
      </h3>

      <div className="mt-4">
        <Form {...form}>
          <form className="mt-2 space-y-6 py-4">
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="type"
              label="Process"
              items={defectTypeList}
              maxHeight="20rem"
              width="20.9rem"
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Model"
              label="Model"
              items={modelList || []}
              maxHeight="20rem"
              width="20.9rem"
              callback={handleSelectModel}
            />
            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="NGCategory"
              label="Category"
              items={NGCategoryList || []}
              maxHeight="20rem"
              width="20.9rem"
            />

            <ComboboxForm
              control={form.control}
              setValue={form.setValue}
              name="Year"
              label="Year"
              items={YEAR_LIST || []}
              maxHeight="20rem"
              width="20.9rem"
              callback={handleSelectYear}
            />
          </form>
        </Form>
      </div>
    </section>
  );
}
