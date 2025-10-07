import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardExec() {
  const [kpiData, setKpiData] = useState([]);
  const [sustainData, setSustainData] = useState(null);

  useEffect(() => {
    // Fetch both Finance KPIs and Sustainability Data
    Promise.all([API.get("/kpis"), API.get("/sustainability")])
      .then(([kpiRes, sustainRes]) => {
        setKpiData(kpiRes.data);
        setSustainData(sustainRes.data);
      })
      .catch((err) => console.error("Error loading executive dashboard data:", err));
  }, []);

  if (!kpiData.length || !sustainData)
    return <div className="p-6 text-gray-600">Loading Executive Overview...</div>;

  const COLORS = ["#22c55e", "#2563eb", "#facc15", "#ef4444", "#9333ea"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">
          🏢 Executive Intelligence Dashboard
        </h1>
        <p className="text-gray-500 mb-4">
          Unified overview of business, sustainability, and operational health.
        </p>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SummaryCard title="Total Profit (Last 6 mo)" value={`$${kpiData.reduce((a, b) => a + b.profit, 0).toLocaleString()}`} color="text-green-600" />
          <SummaryCard title="Avg CO₂ Emissions" value={`${Math.round(kpiData.reduce((a, b) => a + b.co2, 0) / kpiData.length)} kg`} color="text-red-600" />
          <SummaryCard title="Avg On-Time Rate" value={`${Math.round(kpiData.reduce((a, b) => a + b.onTimeRate, 0) / kpiData.length)}%`} color="text-blue-600" />
          <SummaryCard title="Delay Cost (Last 6 mo)" value={`$${kpiData.reduce((a, b) => a + b.delayCost, 0).toLocaleString()}`} color="text-yellow-600" />
        </div>

        {/* KPI Trends (Profit & Delay Cost) */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">
            💰 Profit & Delay Cost Trend (6-Month Overview)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={kpiData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="profit" stroke="#22c55e" name="Profit ($)" />
              <Line type="monotone" dataKey="delayCost" stroke="#ef4444" name="Delay Cost ($)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sustainability Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* CO₂ by Mode */}
          <div className="bg-white p-5 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">🌿 CO₂ by Shipping Mode</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sustainData.modeLeaderboard}
                  dataKey="avgCO2"
                  nameKey="mode"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  label
                >
                  {sustainData.modeLeaderboard.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* CO₂ by City */}
          <div className="bg-white p-5 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">🏙️ City-Wise CO₂ Impact</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sustainData.cityCO2}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="city" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgCO2" fill="#22c55e" name="Avg CO₂ (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Insight */}
        <div className="bg-white p-5 rounded-lg shadow mt-6">
          <h2 className="text-lg font-semibold mb-2 text-gray-800">📊 Strategic Insights</h2>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>✅ <strong>{sustainData.summary.bestMode}</strong> is currently the most carbon-efficient mode.</li>
            <li>📉 CO₂ Reduction Rate stands at <strong>{sustainData.summary.reductionRate}%</strong>.</li>
            <li>🚛 Average on-time delivery performance: <strong>{Math.round(kpiData.reduce((a, b) => a + b.onTimeRate, 0) / kpiData.length)}%</strong>.</li>
            <li>💸 Total profit in last 6 months: <strong>${kpiData.reduce((a, b) => a + b.profit, 0).toLocaleString()}</strong>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Summary Card Component */
function SummaryCard({ title, value, color }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center justify-center">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
