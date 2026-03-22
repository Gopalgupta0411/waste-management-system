import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import WasteDetection from "./pages/WasteDetection";
import Sanitization from "./pages/Sanitization";
import Chatbot from "./pages/Chatbot";
import AdminAnalytics from "./pages/AdminAnalytics";
import NotFound from "./pages/NotFound";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import AboutUs from "./pages/AboutUs";
import Complaints from "./pages/Complaints";
import Landing from "./pages/Landing"; // ⭐ NEW

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

export default function App() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const hideLayout = ["/login", "/register", "/reset-password"].some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <div className="flex">
      {/* Sidebar only if logged in */}
      {!hideLayout && user && <Sidebar />}

      <div className="flex-1 flex flex-col">
        {/* Topbar only if logged in */}
        {!hideLayout && user && <Topbar />}

        <main className={hideLayout ? "p-0" : "p-6"}>
          <Routes>

            {/* ⭐ Landing Page */}
            <Route
              path="/"
              element={
                user ? <Navigate to="/dashboard" /> : <Landing />
              }
            />

            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

            {/* Protected routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/waste-detection"
              element={
                <ProtectedRoute>
                  <WasteDetection />
                </ProtectedRoute>
              }
            />

            <Route
              path="/sanitization"
              element={
                <ProtectedRoute>
                  <Sanitization />
                </ProtectedRoute>
              }
            />

            <Route
              path="/chatbot"
              element={
                <ProtectedRoute>
                  <Chatbot />
                </ProtectedRoute>
              }
            />

            <Route
              path="/complaints"
              element={
                <ProtectedRoute>
                  <Complaints />
                </ProtectedRoute>
              }
            />

            {/* Admin only */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminRoute>
                    <AdminAnalytics />
                  </AdminRoute>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/about"
              element={
                <ProtectedRoute>
                  <AboutUs />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}