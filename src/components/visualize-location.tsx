import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Label,
} from "recharts";
import useStore, {
  useFailCodeVisualLize,
  useLocationVisualize,
  useModelExport,
  useUnitExport,
} from "@/lib/hooks";
import CustomPieChartLabel from "./custom-pie-chart-label";
import { useUserInfoStore } from "@/store/user-store";
import { TDefect, visualizeLocationSchema } from "@/lib/types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { processedQueryDate } from "@/lib/utils";
import { COLORS } from "@/lib/constants";
import VisualizeLocationFilter from "./visualize-location-filter";

export default function VisualizeLocation() {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);
  const [qty, setQty] = useState(10);

  const form = useForm<z.infer<typeof visualizeLocationSchema>>({
    resolver: zodResolver(visualizeLocationSchema),
    defaultValues: {
      type: "ASSY Defect",
    },
  });

  const { unitList } = useUnitExport(
    "Export",
    userInfo?.factory,
    form.watch("Model"),
    form.watch("type") as TDefect,
  );
  const { modelList } = useModelExport(
    form.watch("type") as TDefect,
    userInfo?.factory,
  );

  const { failCodeList } = useFailCodeVisualLize(
    form.watch("type") as TDefect,
    userInfo?.factory,
    form.watch("Model"),
    form.watch("Unit"),
  );

  const { isLoading, data } = useLocationVisualize({
    factory: userInfo?.factory,
    type: form.watch("type") as TDefect,
    model: form.watch("Model"),
    unit: form.watch("Unit"),
    failCode: form.watch("failCode"),
    dateHappen_From: (form.watch("dateHappen_From")
      ? processedQueryDate(form.watch("dateHappen_From"))
      : ""
    ).toString(),
    dateHappen_To: (form.watch("dateHappen_To")
      ? processedQueryDate(form.watch("dateHappen_To"))
      : ""
    ).toString(),
    qty,
  });

  const handleResetForm = () => {
    form.setValue("Model", "");
    form.setValue("Unit", "");
    form.setValue("failCode", "");
  };

  const handleSelectModel = () => {
    form.setValue("Unit", "");
    form.setValue("failCode", "");
  };

  const handleSelectUnit = () => {
    form.setValue("failCode", "");
  };

  return (
    <div className="flex flex-1 gap-x-4">
      <VisualizeLocationFilter
        title="NG Location View"
        form={form}
        unitList={unitList}
        modelList={modelList}
        failCodeList={failCodeList}
        setQty={setQty}
        handleResetForm={handleResetForm}
        handleSelectModel={handleSelectModel}
        handleSelectUnit={handleSelectUnit}
      />
      <section className="relative flex-1 rounded-lg border bg-card shadow">
        <h2 className="absolute flex items-center gap-x-4 p-7 text-2xl font-semibold leading-none tracking-tight">
          Chart Output {isLoading && <div className="loader"></div>}
        </h2>
        {data?.length === 0 ? (
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-muted-foreground">
            No item found.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={120}
                outerRadius={150}
                paddingAngle={2}
                cornerRadius={6}
                dataKey="value"
                animationBegin={0}
                animationDuration={1000}
                label={
                  <CustomPieChartLabel
                    centerText={`Total ${data?.length} items`}
                  />
                }
              >
                {data?.map((entry, index) => {
                  return (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index]}
                      // style={{
                      //   filter: `drop-shadow(0px 0px 2px ${COLORS[index % COLORS.length]}`,
                      // }}
                      // stroke="0"
                    />
                  );
                })}
              </Pie>
              <Label />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </section>
    </div>
  );
}
