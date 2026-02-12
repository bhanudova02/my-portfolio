import { Navigate, useLocation } from "react-router-dom"

const DASHBOARD_SESSION_KEY = "dashboard_is_logged_in"

export default function DashboardProtectedRoute({ children }) {
  const location = useLocation()
  const isAuthenticated =
    typeof window !== "undefined" && localStorage.getItem(DASHBOARD_SESSION_KEY) === "true"

  if (!isAuthenticated) {
    return <Navigate to="/dashboard/login" state={{ from: location }} replace />
  }

  return children
}
