import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

export default function DashboardFinance() {
  const user = JSON.parse(localStorage.getItem("user"));
  const data = [
    { month: "Jan", profit: 4000 },
    { month: "Feb", profit: 3000 },
    { month: "Mar", profit: 5000 },
    { month: "Apr", profit: 4500 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Finance Dashboard</h1>
      <p>Welcome {user.email}</p>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">Profit Trends</h2>
        <LineChart width={600} height={300} data={data} className="mt-4">
          <Line type="monotone" dataKey="profit" stroke="#2563eb" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </div>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">Carbon Pricing Impact</h2>
        <p>If CO₂ tax = $50/ton → Expected cost impact: <span className="font-bold">$120</span></p>
      </div>
    </div>
  );
}
