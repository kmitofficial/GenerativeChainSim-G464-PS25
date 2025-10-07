import React, { useEffect, useState } from "react";
import API from "../api";
import OrderTable from "../components/OrderTable";
import Navbar from "../components/Navbar";


export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/mock-orders/history");
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="p-6 text-center text-gray-500">Loading...</div>;

  const avgProfit = (
    orders.reduce((acc, o) => acc + parseFloat(o.profit), 0) / orders.length
  ).toFixed(2);

  const avgCO2 = (
    orders.reduce((acc, o) => acc + parseFloat(o.co2), 0) / orders.length
  ).toFixed(2);

  const onTimeAvg = (
    100 - orders.reduce((acc, o) => acc + parseFloat(o.delay_risk), 0) / orders.length * 100
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Order History</h1>

        <div className="flex gap-4 mb-4">
          <div className="bg-white shadow p-3 rounded flex-1">
            <p className="text-gray-600 text-sm">Average Profit</p>
            <p className="text-xl font-semibold">${avgProfit}</p>
          </div>
          <div className="bg-white shadow p-3 rounded flex-1">
            <p className="text-gray-600 text-sm">Average CO₂ Emission</p>
            <p className="text-xl font-semibold">{avgCO2} kg</p>
          </div>
          <div className="bg-white shadow p-3 rounded flex-1">
            <p className="text-gray-600 text-sm">On-Time Delivery Rate</p>
            <p className="text-xl font-semibold">{onTimeAvg}%</p>
          </div>
        </div>

        <OrderTable data={orders} />
      </div>
    </div>
  );
}
