import React from "react";
export default function LeaderboardTable({ data = [] }) {
  const sorted = [...data].sort((a, b) => b.efficiencyScore - a.efficiencyScore);

  return (
    <div className="overflow-x-auto bg-white shadow rounded-lg">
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
          {sorted.map((row, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{i + 1}</td>
              <td className="px-4 py-2 font-semibold">{row.mode}</td>
              <td className="px-4 py-2">{row.avgCO2}</td>
              <td className="px-4 py-2">{row.totalOrders}</td>
              <td className="px-4 py-2 text-green-600 font-semibold">
                {row.efficiencyScore}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
