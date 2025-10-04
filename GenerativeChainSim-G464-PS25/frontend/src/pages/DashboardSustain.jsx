import React from "react";

export default function DashboardSustain() {
  const user = JSON.parse(localStorage.getItem("user"));

  const co2Saved = 1250; // mock data
  const target = 2000;
  const progress = (co2Saved / target) * 100;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Sustainability Dashboard</h1>
      <p>Welcome {user.email}</p>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">CO₂ Saved</h2>
        <p className="text-2xl">{co2Saved} kg CO₂ avoided</p>
        <div className="bg-gray-200 h-4 rounded mt-2">
          <div style={{width: `${progress}%`}} className="bg-green-500 h-4 rounded"></div>
        </div>
        <p>{progress.toFixed(1)}% of target achieved</p>
      </div>

      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold">Sustainability Score</h2>
        <p className="text-3xl text-green-700">87 / 100 🌱</p>
      </div>
    </div>
  );
}
