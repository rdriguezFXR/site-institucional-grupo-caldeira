
import * as React from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart";
import {
  Bar,
  BarChart as RechartsBarChart,
  Line,
  LineChart as RechartsLineChart,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from "recharts";

interface ChartProps {
  data: any;
  height?: number | string;
  width?: number | string;
}

export const BarChart: React.FC<ChartProps> = ({ data, height = "100%", width = "100%" }) => {
  return (
    <ChartContainer className="h-full w-full" config={{}}>
      <RechartsBarChart data={data.labels.map((label: string, index: number) => {
        const dataPoint: Record<string, any> = { name: label };
        data.datasets.forEach((dataset: any, i: number) => {
          dataPoint[dataset.label || `Dataset ${i}`] = dataset.data[index];
        });
        return dataPoint;
      })}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip 
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-caldeira-900 border border-gold-500/20 p-3 rounded">
                  <p className="text-white font-medium">{label}</p>
                  {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color || "#D19F33" }}>
                      {entry.name}: {entry.value}
                    </p>
                  ))}
                </div>
              );
            }
            return null;
          }}
        />
        <Legend />
        {data.datasets.map((dataset: any, index: number) => (
          <Bar 
            key={index}
            dataKey={dataset.label || `Dataset ${index}`}
            fill={dataset.backgroundColor || `rgba(209, 159, 51, ${0.7 - (index * 0.2)})`}
          />
        ))}
      </RechartsBarChart>
    </ChartContainer>
  );
};

export const LineChart: React.FC<ChartProps> = ({ data, height = "100%", width = "100%" }) => {
  return (
    <ChartContainer className="h-full w-full" config={{}}>
      <RechartsLineChart data={data.labels.map((label: string, index: number) => {
        const dataPoint: Record<string, any> = { name: label };
        data.datasets.forEach((dataset: any, i: number) => {
          dataPoint[dataset.label || `Dataset ${i}`] = dataset.data[index];
        });
        return dataPoint;
      })}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip 
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-caldeira-900 border border-gold-500/20 p-3 rounded">
                  <p className="text-white font-medium">{label}</p>
                  {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color || "#D19F33" }}>
                      {entry.name}: {entry.value}
                    </p>
                  ))}
                </div>
              );
            }
            return null;
          }}
        />
        <Legend />
        {data.datasets.map((dataset: any, index: number) => (
          <Line
            key={index}
            type="monotone"
            dataKey={dataset.label || `Dataset ${index}`}
            stroke={dataset.borderColor || "#D19F33"}
            fill={dataset.backgroundColor || "rgba(209, 159, 51, 0.1)"}
            activeDot={{ r: 8 }}
          />
        ))}
      </RechartsLineChart>
    </ChartContainer>
  );
};

export const PieChart: React.FC<ChartProps> = ({ data, height = "100%", width = "100%" }) => {
  return (
    <ChartContainer className="h-full w-full" config={{}}>
      <RechartsPieChart>
        <Tooltip 
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-caldeira-900 border border-gold-500/20 p-3 rounded">
                  <p className="text-white font-medium">{payload[0].name}</p>
                  <p style={{ color: payload[0].color || "#D19F33" }}>
                    {payload[0].value}
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
        <Legend />
        <Pie
          data={data.labels.map((label: string, index: number) => ({
            name: label,
            value: data.datasets[0].data[index],
          }))}
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#D19F33"
          dataKey="value"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {data.labels.map((_: string, index: number) => (
            <Cell 
              key={`cell-${index}`} 
              fill={data.datasets[0].backgroundColor[index] || `rgba(209, 159, 51, ${0.7 - (index * 0.1)})`} 
            />
          ))}
        </Pie>
      </RechartsPieChart>
    </ChartContainer>
  );
};
