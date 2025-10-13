import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DashboardSustain() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/sustainability")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching sustainability data:", err));
  }, []);

  if (!data) return <div className="p-6 text-gray-600">Loading Sustainability Data...</div>;

  const { summary, modeLeaderboard, cityCO2, supplierImpact } = data;

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">🌿 Sustainability Dashboard</h1>
          <p className="text-gray-500 text-sm">Real-time CO₂ Insights for Green Logistics</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SummaryCard title="Total CO₂ Emissions" value={`${summary.totalCO2} kg`} color="text-red-600" />
          <SummaryCard title="Avg CO₂ per Order" value={`${summary.avgCO2PerOrder} kg`} color="text-green-600" />
          <SummaryCard title="Reduction Rate" value={`${summary.reductionRate}%`} color="text-blue-600" />
          <SummaryCard title="Best Mode" value={summary.bestMode} color="text-emerald-600" />
        </div>

        {/* Leaderboard */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">🚛 Mode Efficiency Leaderboard</h2>
          <LeaderboardTable data={modeLeaderboard} />
        </div>

        {/* City CO₂ Chart */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">🏙️ CO₂ Emissions by City</h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={cityCO2}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="avgCO2" stroke="#16a34a" fill="#bbf7d0" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Supplier Impact Table */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">🏭 Supplier Impact Analysis</h2>
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Supplier</th>
                <th className="px-4 py-2 text-left">Avg CO₂ (kg)</th>
                <th className="px-4 py-2 text-left">Reliability (%)</th>
                <th className="px-4 py-2 text-left">Efficiency Score</th>
              </tr>
            </thead>
            <tbody>
              {supplierImpact.map((s, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 font-semibold">{s.supplier}</td>
                  <td className="px-4 py-2">{s.avgCO2}</td>
                  <td className="px-4 py-2">{s.reliability}</td>
                  <td className="px-4 py-2 text-green-700 font-semibold">{s.efficiencyScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* Reusable Summary Card */
function SummaryCard({ title, value, color }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center justify-center">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

/* Leaderboard Table */
function LeaderboardTable({ data }) {
  return (
    <table className="min-w-full text-sm">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2 text-left">Rank</th>
          <th className="px-4 py-2 text-left">Mode</th>
          <th className="px-4 py-2 text-left">Avg CO₂ (kg)</th>
          <th className="px-4 py-2 text-left">Orders</th>
          <th className="px-4 py-2 text-left">Efficiency Score</th>
        </tr>
      </thead>
      <tbody>
        {data
          .sort((a, b) => b.efficiencyScore - a.efficiencyScore)
          .map((row, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{i + 1}</td>
              <td className="px-4 py-2 font-semibold">{row.mode}</td>
              <td className="px-4 py-2">{row.avgCO2}</td>
              <td className="px-4 py-2">{row.totalOrders}</td>
              <td className="px-4 py-2 text-green-700 font-semibold">{row.efficiencyScore}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
