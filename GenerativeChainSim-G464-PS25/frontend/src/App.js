import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardOps from "./pages/DashboardOps";
import DashboardFinance from "./pages/DashboardFinance";
import DashboardSustain from "./pages/DashboardSustain";
import DashboardExec from "./pages/DashboardExec";
import DashboardAnalyst from "./pages/DashboardAnalyst";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes per Role */}
        <Route path="/ops" element={<ProtectedRoute role="operations"><DashboardOps/></ProtectedRoute>} />
        <Route path="/finance" element={<ProtectedRoute role="finance"><DashboardFinance/></ProtectedRoute>} />
        <Route path="/sustain" element={<ProtectedRoute role="sustainability"><DashboardSustain/></ProtectedRoute>} />
        <Route path="/exec" element={<ProtectedRoute role="executive"><DashboardExec/></ProtectedRoute>} />
        <Route path="/analyst" element={<ProtectedRoute role="analyst"><DashboardAnalyst/></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;


// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import DashboardOps from "./pages/DashboardOps";
// import DashboardFinance from "./pages/DashboardFinance";
// import DashboardSustain from "./pages/DashboardSustain";
// import DashboardExec from "./pages/DashboardExec";
// import DashboardAnalyst from "./pages/DashboardAnalyst";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* 👇 Default route */}
//         <Route path="/" element={<Navigate to="/login" />} />

//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Protected Routes per Role */}
//         <Route
//           path="/ops"
//           element={
//             <ProtectedRoute role="operations">
//               <DashboardOps />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/finance"
//           element={
//             <ProtectedRoute role="finance">
//               <DashboardFinance />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/sustain"
//           element={
//             <ProtectedRoute role="sustainability">
//               <DashboardSustain />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/exec"
//           element={
//             <ProtectedRoute role="executive">
//               <DashboardExec />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/analyst"
//           element={
//             <ProtectedRoute role="analyst">
//               <DashboardAnalyst />
//             </ProtectedRoute>
//           }
//         />

//         {/* 👇 Catch-all for unknown routes */}
//         <Route path="*" element={<Navigate to="/login" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

