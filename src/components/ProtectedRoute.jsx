import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in → login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Logged in → allow
  return children;
}