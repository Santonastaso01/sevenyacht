"use client";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface RevenueChartProps {
  data: { month: string; revenue: number }[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="bg-surface border border-border rounded-lg p-5">
      <h3 className="text-lg font-semibold text-black mb-4">Revenue by Month</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6E6E6" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#464646", fontSize: 11 }}
              axisLine={{ stroke: "#E6E6E6" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#464646", fontSize: 11 }}
              axisLine={{ stroke: "#E6E6E6" }}
              tickLine={false}
              tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #E6E6E6",
                borderRadius: "6px",
                color: "#000000",
                fontSize: 12,
              }}
              formatter={(v: number | undefined) => [`€${(v ?? 0).toLocaleString("it-IT")}`, "Revenue"]}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#000000"
              strokeWidth={2}
              dot={{ fill: "#000000", r: 3 }}
              activeDot={{ r: 5, fill: "#000000" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
