"use client";

import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface WeightPoint {
  date: string;
  weight: number;
}

export default function WeightChart({ data, goalWeight }: { data: WeightPoint[]; goalWeight: number | null }) {
  if (data.length === 0) {
    return <p className="py-8 text-center text-sm text-muted">Aún no hay pesajes registrados.</p>;
  }

  const weights = data.map((d) => d.weight).concat(goalWeight ? [goalWeight] : []);
  const min = Math.floor(Math.min(...weights) - 1);
  const max = Math.ceil(Math.max(...weights) + 1);

  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
          <XAxis
            dataKey="date"
            tickFormatter={(v: string) => new Date(v).toLocaleDateString("es", { day: "2-digit", month: "short" })}
            tick={{ fill: "var(--muted)", fontSize: 10 }}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
            minTickGap={30}
          />
          <YAxis
            domain={[min, max]}
            tick={{ fill: "var(--muted)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={{
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelFormatter={(v) => new Date(String(v)).toLocaleDateString("es")}
            formatter={(value) => [`${value} kg`, "Peso"]}
          />
          {goalWeight && (
            <ReferenceLine
              y={goalWeight}
              stroke="var(--lime)"
              strokeDasharray="4 4"
              label={{ value: "Meta", fill: "var(--lime)", fontSize: 10, position: "insideTopRight" }}
            />
          )}
          <Line type="monotone" dataKey="weight" stroke="var(--lime)" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
