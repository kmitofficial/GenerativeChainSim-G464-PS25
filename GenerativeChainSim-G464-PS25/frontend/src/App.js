import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import LandingPage from "./components/landingpage";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardOps from "./pages/DashboardOps";
import DashboardFinance from "./pages/DashboardFinance";
import DashboardSustain from "./pages/DashboardSustain";
import DashboardExec from "./pages/DashboardExec";
import DashboardAnalyst from "./pages/DashboardAnalyst";
import OrderHistory from "./pages/OrderHistory";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Role-based dashboards */}
          <Route
            path="/ops"
            element={
              <ProtectedRoute allowedRoles={["operations"]}>
                <DashboardOps />
              </ProtectedRoute>
            }
          />
          <Route
            path="/finance"
            element={
              <ProtectedRoute allowedRoles={["finance"]}>
                <DashboardFinance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sustain"
            element={
              <ProtectedRoute allowedRoles={["sustainability"]}>
                <DashboardSustain />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exec"
            element={
              <ProtectedRoute allowedRoles={["executive"]}>
                <DashboardExec />
              </ProtectedRoute>
            }
          />
          <Route
            path="/analyst"
            element={
              <ProtectedRoute allowedRoles={["analyst"]}>
                <DashboardAnalyst />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mock-orders"
            element={
              <ProtectedRoute allowedRoles={["operations", "analyst"]}>
                <OrderHistory />
              </ProtectedRoute>
            }
          />
          <Route
  path="/analyst"
            element={
              <ProtectedRoute allowedRoles={["analyst", "executive"]}>
                <DashboardAnalyst />
              </ProtectedRoute>
            }
          />
        <Route
  path="/ops-enhanced"
  element={
    <ProtectedRoute allowedRoles={["operations","analyst"]}>
      <DashboardOps />
    </ProtectedRoute>
  }
/>


        </Routes>
      </Router>
    </AuthProvider>
  );
}
