import React, { useState } from "react";

export default function Signup() {
  const [role, setRole] = useState("operations");

  const handleSignup = (e) => {
    e.preventDefault();
    alert("Signup not yet implemented! Use demo logins like ops@demo.com");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSignup} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Signup</h2>
        <input type="email" placeholder="Email" className="w-full mb-3 p-2 border rounded" />
        <input type="password" placeholder="Password" className="w-full mb-3 p-2 border rounded" />
        <select className="w-full mb-3 p-2 border rounded" value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="operations">Operations</option>
          <option value="finance">Finance</option>
          <option value="sustainability">Sustainability</option>
          <option value="executive">Executive</option>
          <option value="analyst">Analyst</option>
        </select>
        <button className="w-full bg-green-500 text-white p-2 rounded">Signup</button>
      </form>
    </div>
  );
}
