"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface OccupancyChartProps {
  data: { vessel: string; days: number }[];
  title?: string;
  dataKey?: string;
  barLabel?: string;
  formatValue?: (v: number) => string;
}

export function OccupancyChart({
  data,
  title = "Occupancy per Vessel",
  dataKey = "days",
  barLabel = "Booked Days",
  formatValue,
}: OccupancyChartProps) {
  return (
    <div className="bg-surface border border-border rounded-lg p-5">
      <h3 className="text-lg font-semibold text-black mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6E6E6" />
            <XAxis
              dataKey="vessel"
              tick={{ fill: "#464646", fontSize: 11 }}
              axisLine={{ stroke: "#E6E6E6" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#464646", fontSize: 11 }}
              axisLine={{ stroke: "#E6E6E6" }}
              tickLine={false}
              tickFormatter={formatValue}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #E6E6E6",
                borderRadius: "6px",
                color: "#000000",
                fontSize: 12,
              }}
              formatter={(v: number | undefined) => [
                v != null ? (formatValue ? formatValue(v) : v) : 0,
                barLabel,
              ]}
            />
            <Bar dataKey={dataKey} fill="#000000" radius={[4, 4, 0, 0]} maxBarSize={60} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
