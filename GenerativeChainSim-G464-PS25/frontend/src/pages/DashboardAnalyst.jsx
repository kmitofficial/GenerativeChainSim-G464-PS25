import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Slider } from "@mui/material";
import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip } from "recharts";

export default function DashboardAnalyst() {
  const [weights, setWeights] = useState({ alpha: 1.0, beta: 0.01, gamma: 0.001 });
  const [results, setResults] = useState([]);
  const [bestMode, setBestMode] = useState(null);

  // Mock simulate function (replace later with backend call)
  const simulate = () => {
    const modes = ["Standard Class", "Second Class", "First Class", "Same Day"];
    const simulated = modes.map((m) => ({
      mode: m,
      delivery_time: +(Math.random() * 5 + 1).toFixed(2),
      delay_risk: +(Math.random()).toFixed(2),
      profit: +(Math.random() * 100 + 20).toFixed(2),
      co2: +(Math.random() * 5 + 1).toFixed(2),
    }));

    // Apply scoring function
    const scored = simulated.map((s) => {
      const on_time_prob = 1 - s.delay_risk;
      const score = weights.alpha * on_time_prob + weights.beta * s.profit - weights.gamma * s.co2;
      return { ...s, score: +score.toFixed(4) };
    });

    const sorted = scored.sort((a, b) => b.score - a.score);
    setResults(sorted);
    setBestMode(sorted[0]);
  };

  return (
    <div className="min-h-screen bg-indigo-50">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2 text-indigo-700">Analyst Sandbox Dashboard 🎛️</h1>
        <p className="text-gray-600 mb-6">
          Adjust decision weights and observe how logistics recommendations evolve.
        </p>

        {/* Weight Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <WeightSlider label="Timeliness Weight (α)" value={weights.alpha} onChange={(v) => setWeights({ ...weights, alpha: v })} min={0} max={2} step={0.1} />
          <WeightSlider label="Profit Weight (β)" value={weights.beta} onChange={(v) => setWeights({ ...weights, beta: v })} min={0} max={0.1} step={0.005} />
          <WeightSlider label="CO₂ Penalty (γ)" value={weights.gamma} onChange={(v) => setWeights({ ...weights, gamma: v })} min={0} max={0.01} step={0.0005} />
        </div>

        {/* Run Simulation */}
        <button
          onClick={simulate}
          className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition"
        >
          Simulate Decision
        </button>

        {/* Results */}
        {bestMode && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">
              Recommended Mode: <span className="text-indigo-700">{bestMode.mode}</span>
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Based on α={weights.alpha}, β={weights.beta}, γ={weights.gamma}
            </p>

            {/* Table */}
            <div className="overflow-x-auto bg-white rounded shadow">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Mode</th>
                    <th className="px-4 py-2 text-left">Delivery Time (days)</th>
                    <th className="px-4 py-2 text-left">Delay Risk</th>
                    <th className="px-4 py-2 text-left">Profit ($)</th>
                    <th className="px-4 py-2 text-left">CO₂ (kg)</th>
                    <th className="px-4 py-2 text-left">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i} className={`border-t ${i === 0 ? "bg-indigo-50" : "hover:bg-gray-50"}`}>
                      <td className="px-4 py-2 font-medium">{r.mode}</td>
                      <td className="px-4 py-2">{r.delivery_time}</td>
                      <td className="px-4 py-2">{r.delay_risk}</td>
                      <td className="px-4 py-2">{r.profit}</td>
                      <td className="px-4 py-2">{r.co2}</td>
                      <td className="px-4 py-2 text-indigo-700 font-semibold">{r.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tradeoff Radar Chart */}
            <div className="bg-white mt-6 p-4 rounded shadow">
              <h3 className="text-md font-semibold mb-2 text-gray-700">Trade-off Visualization</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={results}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="mode" />
                  <PolarRadiusAxis />
                  <Tooltip />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#4f46e5"
                    fill="#818cf8"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Weight Slider Component */
function WeightSlider({ label, value, onChange, min, max, step }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-700 text-sm font-medium mb-2">{label}</p>
      <Slider
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e, v) => onChange(v)}
        valueLabelDisplay="auto"
        color="secondary"
      />
    </div>
  );
}
