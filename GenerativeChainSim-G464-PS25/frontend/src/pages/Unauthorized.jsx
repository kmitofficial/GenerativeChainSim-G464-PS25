import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
      <p className="text-gray-700 mb-4">
        You don’t have permission to view this page.
      </p>
      <Link to="/login" className="text-blue-600">Go Back</Link>
    </div>
  );
}
