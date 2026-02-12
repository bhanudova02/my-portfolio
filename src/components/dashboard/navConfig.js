import { FaBell, FaHome, FaUserShield } from "react-icons/fa"

export const dashboardNavLinks = [
  { path: "/dashboard", label: "Dashboard", icon: FaHome, permission: null },
  { path: "/dashboard/notifications", label: "Notifications", icon: FaBell, permission: "Notifications" },
  { path: "/dashboard/create-admin", label: "Create-Admin", icon: FaUserShield, permission: "Create Admin" },
]

export function getVisibleDashboardLinks(user) {
  if (!user || !user.isAdmin) return dashboardNavLinks
  const permissions = user.permissions || []
  return dashboardNavLinks.filter((link) => !link.permission || permissions.includes(link.permission))
}
