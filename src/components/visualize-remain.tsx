import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Label,
  Bar,
} from "recharts";
import useStore, { useRemainVisualize } from "@/lib/hooks";

import { useUserInfoStore } from "@/store/user-store";
import { COLORS } from "@/lib/constants";

export default function VisualizeRemain() {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  const { remainVisualize } = useRemainVisualize({
    factory: userInfo?.factory,
  });

  const data: any = [
    {
      name: `>1w`,
    },
    {
      name: `>2w`,
    },
    {
      name: `>3w`,
    },
    {
      name: `>4w`,
    },
  ];

  remainVisualize?.map((item: any) => {
    Object.keys(item).forEach(function (key, index) {
      data[0][item.label] = item[">1w"];
      data[1][item.label] = item[">2w"];
      data[2][item.label] = item[">3w"];
      data[3][item.label] = item[">4w"];
    });
  });

  return (
    <div className="flex flex-1 gap-x-4">
      {/* <VisualizeCategoryFilter
        title="NG Category View"
        handleResetForm={handleResetForm}
        handleSelectModel={handleSelectModel}
        handleSelectYear={handleSelectYear}
        NGCategoryList={NGCategoryList}
        modelList={modelList}
        form={form}
      /> */}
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
            {remainVisualize?.map((item: any, index: number) => (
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
