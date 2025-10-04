import React, { useState } from "react";
import API from "../api";

export default function DashboardOps() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [order, setOrder] = useState({ product_category: 1, quantity: 10, price: 100 });
  const [results, setResults] = useState(null);

  const handleSimulate = async () => {
    try {
      const res = await API.post("/simulate", { order });
      setResults(res.data);
    } catch (err) {
      alert("Error simulating order");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Operations Dashboard</h1>
      <p>Welcome {user.email}</p>

      {/* Input form */}
      <div className="bg-white p-4 shadow rounded mt-4">
        <h2 className="font-semibold mb-2">New Order Simulation</h2>
        <input type="number" placeholder="Quantity" className="border p-2 mr-2"
          value={order.quantity}
          onChange={(e)=>setOrder({...order, quantity: e.target.value})} />
        <input type="number" placeholder="Price" className="border p-2 mr-2"
          value={order.price}
          onChange={(e)=>setOrder({...order, price: e.target.value})} />
        <button onClick={handleSimulate} className="bg-blue-500 text-white px-4 py-2 rounded">Simulate</button>
      </div>

      {/* Results */}
      {results && (
        <div className="mt-4">
          <h3 className="font-semibold">Simulation Results</h3>
          <table className="table-auto w-full mt-2 border">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2">Mode</th>
                <th>Delivery Time</th>
                <th>Delay Risk</th>
                <th>Profit</th>
                <th>CO₂</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {results.predictions.map((p, idx) => (
                <tr key={idx} className="text-center border">
                  <td>{p.mode}</td>
                  <td>{p.delivery_time.toFixed(2)} days</td>
                  <td>{(p.delay_risk*100).toFixed(1)}%</td>
                  <td>${p.profit.toFixed(2)}</td>
                  <td>{p.co2.toFixed(2)} kg</td>
                  <td>{p.score.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-green-600">✅ Recommended: {results.recommended_mode}</p>
        </div>
      )}
    </div>
  );
}
