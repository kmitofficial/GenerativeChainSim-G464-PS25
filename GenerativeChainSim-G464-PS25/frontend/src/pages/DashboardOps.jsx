import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import RouteMap from "../components/RouteMap";
import {
 Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, Bar
} from "recharts";


export default function DashboardOpsEnhanced() {
  const [form, setForm] = useState({
    city_enc: 0,
    state_enc: 0,
    region_enc: 0,
    product_category_id: 1,
    order_item_quantity: 1,
    order_item_discount: 0.0,
    order_item_total: 100,
    weight: 5.0,
  });
  const [simulation, setSimulation] = useState(null);
  const [disruptions, setDisruptions] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [dRes, aRes, kRes] = await Promise.all([
        API.get("/ops/disruptions"),
        API.get("/ops/alerts"),
        API.get("/kpis"),
      ]);
      setDisruptions(dRes.data.disruptions || []);
      setAlerts(aRes.data || []);
      setKpis(kRes.data || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSimulate = async () => {
    try {
      const res = await API.post("/ops/simulate", form);
      setSimulation(res.data);
    } catch (err) {
      console.error(err);
      alert("Simulation failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Operations Control Center</h1>

        {/* --- KPI Section --- */}
        {kpis && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <KPI title="On-time Delivery" value={`${(kpis.onTimeRate * 100).toFixed(1)}%`} />
            <KPI title="Avg Profit" value={`$${kpis.avgProfit.toFixed(2)}`} />
            <KPI title="Avg CO₂ per Order" value={`${kpis.avgCO2.toFixed(2)} kg`} />
            <KPI title="Delay Risk (Avg)" value={`${(kpis.avgDelayRisk * 100).toFixed(1)}%`} />
          </div>
        )}

        {/* --- Simulation Input --- */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">New Order Simulation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {Object.keys(form).map((key) => (
              <input
                key={key}
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="border p-2 rounded text-sm"
                placeholder={key.replace(/_/g, " ")}
              />
            ))}
          </div>
          <button
            onClick={handleSimulate}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Simulate
          </button>
        </div>

        {/* --- KPI Trend Chart --- */}
{ kpis?.kpis && (
  <div className="bg-white p-4 rounded shadow">
    <h2 className="font-semibold mb-3">KPI Trends (6-Month View)</h2>
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={kpis.kpis}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis yAxisId="left" orientation="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip />
        <Legend />
        <Bar yAxisId="left" dataKey="profit" fill="#3b82f6" name="Profit ($)" />
        <Line yAxisId="right" type="monotone" dataKey="onTimeRate" stroke="#22c55e" name="On-time Rate" />
        <Line yAxisId="right" type="monotone" dataKey="co2" stroke="#f59e0b" name="CO₂ (kg)" />
      </ComposedChart>
    </ResponsiveContainer>
    <p className="text-xs text-gray-500 mt-2">
      {kpis.mode === "mock"
        ? "Showing mock data (no real orders yet)."
        : "Live KPIs generated from actual order performance."}
    </p>
  </div>
)}

        {/* --- Simulation Results --- */}
        {simulation && (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-3">Simulation Results</h2>
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2">Mode</th>
                  <th className="px-3 py-2">Delivery Time</th>
                  <th className="px-3 py-2">Delay Risk</th>
                  <th className="px-3 py-2">Profit</th>
                  <th className="px-3 py-2">CO₂</th>
                  <th className="px-3 py-2">Score</th>
                </tr>
              </thead>
              <tbody>
                {simulation.modes.map((m, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-3 py-2">{m.mode}</td>
                    <td className="px-3 py-2">{m.delivery_time}</td>
                    <td className="px-3 py-2">{(m.delay_risk * 100).toFixed(1)}%</td>
                    <td className="px-3 py-2">${m.profit}</td>
                    <td className="px-3 py-2">{m.co2} kg</td>
                    <td className="px-3 py-2 font-semibold text-blue-600">{m.score.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-3 text-green-700 font-medium">
              ✅ Recommended: <strong>{simulation.best.mode}</strong>  
              — Predicted profit ${simulation.best.profit.toFixed(2)}, delay risk {(simulation.best.delay_risk * 100).toFixed(1)}%
            </div>
          </div>
        )}

        {/* --- Disruptions Map + Alerts --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Live Map</h2>
            <RouteMap disruptions={disruptions} />
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Alerts</h2>
            {alerts.length === 0 ? (
              <p className="text-sm text-gray-500">No alerts</p>
            ) : (
              alerts.map((a) => (
                <div key={a._id} className="p-2 border rounded mb-2">
                  <div className="font-medium">{a.message}</div>
                  <div className="text-xs text-gray-500">{new Date(a.createdAt).toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow text-center">
      <div className="text-gray-600 text-sm">{title}</div>
      <div className="text-xl font-bold mt-1">{value}</div>
    </div>
  );
}
