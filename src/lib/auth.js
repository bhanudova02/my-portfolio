export function getAllowedDashboardEmails() {
  const raw = import.meta.env.VITE_ALLOWED_DASHBOARD_EMAILS || ""
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isDashboardEmailAllowed(email) {
  const allowed = getAllowedDashboardEmails()
  if (allowed.length === 0) return true
  return allowed.includes(String(email || "").toLowerCase())
}
