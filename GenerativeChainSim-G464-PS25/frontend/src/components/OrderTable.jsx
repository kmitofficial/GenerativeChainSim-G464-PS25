import React, { useState } from "react";

export default function OrderTable({ data }) {
  const [sortKey, setSortKey] = useState("profit");
  const [sortAsc, setSortAsc] = useState(false);

  const sortedData = [...data].sort((a, b) => {
    const diff = parseFloat(a[sortKey]) - parseFloat(b[sortKey]);
    return sortAsc ? diff : -diff;
  });

  const handleSort = (key) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  return (
    <div className="overflow-x-auto bg-white shadow rounded-lg">
      <table className="min-w-full table-auto text-sm">
        <thead className="bg-gray-100">
          <tr>
            {["orderId", "city", "mode", "delivery_time", "delay_risk", "profit", "co2"].map((key) => (
              <th
                key={key}
                className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort(key)}
              >
                {key.replace("_", " ").toUpperCase()} {sortKey === key ? (sortAsc ? "▲" : "▼") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((order) => (
            <tr key={order._id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{order.orderId}</td>
              <td className="px-4 py-2">{order.city}</td>
              <td className="px-4 py-2">{order.mode}</td>
              <td className="px-4 py-2">{order.delivery_time} days</td>
              <td className="px-4 py-2">{(order.delay_risk * 100).toFixed(0)}%</td>
              <td className="px-4 py-2">${order.profit}</td>
              <td className="px-4 py-2">{order.co2} kg</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
