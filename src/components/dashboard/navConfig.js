import { FaBell, FaHome } from "react-icons/fa"

export const dashboardNavLinks = [
  { path: "/dashboard", label: "Dashboard", icon: FaHome, permission: null },
  { path: "/dashboard/notifications", label: "Notifications", icon: FaBell, permission: "Notifications" },
]

export function getVisibleDashboardLinks(user) {
  if (!user || !user.isAdmin) return dashboardNavLinks
  const permissions = user.permissions || []
  return dashboardNavLinks.filter((link) => !link.permission || permissions.includes(link.permission))
}
