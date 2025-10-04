import React from "react";

export default function DashboardExec() {
  const user = JSON.parse(localStorage.getItem("user"));

  const kpis = {
    profit: "$1.2M",
    onTime: "92%",
    co2: "15 tons saved"
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Executive Dashboard</h1>
      <p>Welcome {user.email}</p>

      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="bg-white p-4 shadow rounded text-center">
          <h2 className="text-lg font-semibold">Profit</h2>
          <p className="text-2xl">{kpis.profit}</p>
        </div>
        <div className="bg-white p-4 shadow rounded text-center">
          <h2 className="text-lg font-semibold">On-Time Deliveries</h2>
          <p className="text-2xl">{kpis.onTime}</p>
        </div>
        <div className="bg-white p-4 shadow rounded text-center">
          <h2 className="text-lg font-semibold">CO₂ Saved</h2>
          <p className="text-2xl">{kpis.co2}</p>
        </div>
      </div>
    </div>
  );
}
