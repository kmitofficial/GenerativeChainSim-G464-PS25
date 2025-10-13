import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell
} from "recharts";

export const ProfitTrendChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="profit" stroke="#2563eb" strokeWidth={3} />
      <Line type="monotone" dataKey="delayCost" stroke="#dc2626" />
    </LineChart>
  </ResponsiveContainer>
);

export const CarbonReductionChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8}/>
          <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
        </linearGradient>
      </defs>
      <XAxis dataKey="month" />
      <YAxis />
      <CartesianGrid strokeDasharray="3 3" />
      <Tooltip />
      <Area type="monotone" dataKey="co2" stroke="#16a34a" fillOpacity={1} fill="url(#colorCo2)" />
    </AreaChart>
  </ResponsiveContainer>
);

export const OnTimePieChart = ({ value }) => {
  const data = [
    { name: "On-Time", value },
    { name: "Delayed", value: 100 - value },
  ];
  const COLORS = ["#22c55e", "#ef4444"];
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" outerRadius={90} label>
          {data.map((entry, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};
