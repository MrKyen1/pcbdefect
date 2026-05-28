import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Label,
} from "recharts";
import useStore, {
  useModelExport,
  useNGCategory,
  useNGCategoryVisualize,
} from "@/lib/hooks";
import { COLORS } from "@/lib/constants";
import { TDefect, visualizeNGCategorySchema } from "@/lib/types";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUserInfoStore } from "@/store/user-store";
import VisualizeCategoryFilter from "./visualize-category-filter";

export default function VisualizeCategory() {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);
  const form = useForm<z.infer<typeof visualizeNGCategorySchema>>({
    resolver: zodResolver(visualizeNGCategorySchema),
    defaultValues: {
      type: "ASSY Defect",
      Year: new Date().getFullYear().toString(),
    },
  });

  const { NGCategoryVisualize } = useNGCategoryVisualize({
    factory: userInfo?.factory,
    type: form.watch("type") as TDefect,
    Model: form.watch("Model"),
    NGCategory: form.watch("NGCategory"),
    Year: form.watch("Year"),
  });
  const { modelList } = useModelExport(
    form.watch("type") as TDefect,
    userInfo?.factory,
    form.watch("Year"),
  );
  const { NGCategoryList } = useNGCategory(
    userInfo?.factory,
    form.watch("type") as TDefect,
    form.watch("Model"),
    form.watch("Year"),
  );

  const handleResetForm = () => {
    form.setValue("Model", "");
    form.setValue("NGCategory", "");
  };

  const handleSelectModel = () => {
    form.setValue("NGCategory", "");
  };

  const handleSelectYear = () => {
    form.setValue("Model", "");
    form.setValue("NGCategory", "");
  };

  const data: any = [
    {
      name: `Jan-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Feb-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Mar-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Apr-${form.watch("Year").slice(2)}`,
    },
    {
      name: `May-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Jun-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Jul-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Aug-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Sep-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Oct-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Nov-${form.watch("Year").slice(2)}`,
    },
    {
      name: `Dec-${form.watch("Year").slice(2)}`,
    },
  ];

  NGCategoryVisualize?.map((item) => {
    Object.keys(item).forEach(function (key, index) {
      data[0][item.label] = item.Jan;
      data[1][item.label] = item.Feb;
      data[2][item.label] = item.Mar;
      data[3][item.label] = item.Apr;
      data[4][item.label] = item.May;
      data[5][item.label] = item.Jun;
      data[6][item.label] = item.Jul;
      data[7][item.label] = item.Aug;
      data[8][item.label] = item.Sep;
      data[9][item.label] = item.Oct;
      data[10][item.label] = item.Nov;
      data[11][item.label] = item.Dec;
    });
  });

  return (
    <div className="flex flex-1 gap-x-4">
      <VisualizeCategoryFilter
        title="NG Category View"
        handleResetForm={handleResetForm}
        handleSelectModel={handleSelectModel}
        handleSelectYear={handleSelectYear}
        NGCategoryList={NGCategoryList}
        modelList={modelList}
        form={form}
      />
      <section className="flex-1 rounded-lg border bg-card shadow">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis>
              <Label
                style={{
                  textAnchor: "middle",
                  fill: "black",
                }}
                position="insideLeft"
                offset={10}
                angle={270}
                value={"Q'ty (pcs)"}
              />
            </YAxis>
            <Tooltip shared={false} content={<CustomTooltip />} />
            <Legend
              formatter={(value, entry, index) => (
                <span className="text-muted-foreground">{value}</span>
              )}
            />
            {NGCategoryVisualize?.map((item, index) => (
              <Bar
                dataKey={item.label}
                stackId="a"
                key={`bar-${index}`}
                fill={COLORS[index]}
                radius={[5, 5, 5, 5]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip space-y-2 rounded-md bg-accent p-4 text-card-foreground">
        <p>{payload[0].payload.name}</p>
        <p>
          {payload[0].dataKey}:{" "}
          <span className="font-bold">{payload[0].value} pcs</span>
        </p>
      </div>
    );
  }

  return null;
};
