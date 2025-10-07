import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import { ProfitTrendChart } from "../components/KPIChart";

export default function DashboardFinance() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/kpis")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  const avgProfit = data.length ? Math.round(data.reduce((a,b)=>a+b.profit,0)/data.length) : 0;
  const avgDelayCost = data.length ? Math.round(data.reduce((a,b)=>a+b.delayCost,0)/data.length) : 0;

  return (
    <div className="min-h-screen bg-yellow-50">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white shadow rounded p-4">
            <p className="text-gray-600 text-sm">Average Monthly Profit</p>
            <p className="text-2xl font-semibold text-blue-600">${avgProfit}</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <p className="text-gray-600 text-sm">Avg Delay Cost</p>
            <p className="text-2xl font-semibold text-red-500">${avgDelayCost}</p>
          </div>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-lg font-semibold mb-2">Profit vs Delay Cost Trend</h2>
          <ProfitTrendChart data={data} />
        </div>
      </div>
    </div>
  );
}
