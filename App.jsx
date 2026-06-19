import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

import Dashboard from "./pages/Dashboard";
import PresentStudents from "./pages/PresentStudents";
import AbsentStudents from "./pages/AbsentStudents";
import ExcelUpload from "./pages/ExcelUpload";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home (NEW ENTRY PAGE) */}
        <Route path="/dashboard" element={<Home />} />

        {/* Student */}
        <Route path="/" element={<StudentLogin />} />
        <Route path="/student" element={<StudentDashboard />} />

        {/* Admin Login */}
        <Route path="/" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Admin Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/present"
          element={
            <ProtectedRoute>
              <PresentStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/absent"
          element={
            <ProtectedRoute>
              <AbsentStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/excel"
          element={
            <ProtectedRoute>
              <ExcelUpload />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}