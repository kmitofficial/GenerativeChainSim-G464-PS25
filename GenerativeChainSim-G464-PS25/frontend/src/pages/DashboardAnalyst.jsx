import React, { useState } from "react";

export default function DashboardAnalyst() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [weights, setWeights] = useState({ alpha: 1, beta: 0.01, gamma: 0.001 });

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Analyst Dashboard</h1>
      <p>Welcome {user.email}</p>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">Weight Tuning</h2>
        <label>Speed (α)</label>
        <input type="range" min="0" max="2" step="0.1"
          value={weights.alpha}
          onChange={(e)=>setWeights({...weights, alpha: e.target.value})} />
        <p>α = {weights.alpha}</p>

        <label>Profit (β)</label>
        <input type="range" min="0" max="0.1" step="0.01"
          value={weights.beta}
          onChange={(e)=>setWeights({...weights, beta: e.target.value})} />
        <p>β = {weights.beta}</p>

        <label>CO₂ (γ)</label>
        <input type="range" min="0" max="0.01" step="0.001"
          value={weights.gamma}
          onChange={(e)=>setWeights({...weights, gamma: e.target.value})} />
        <p>γ = {weights.gamma}</p>
      </div>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">Explainability</h2>
        <p>Recommended mode balances on-time (α), profit (β), CO₂ (γ).</p>
        <p>Top alternative adds $20 profit but increases emissions by 30%.</p>
      </div>
    </div>
  );
}
