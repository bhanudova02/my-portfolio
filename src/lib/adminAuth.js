import { fetchAdminById, fetchAdminWithPasswordByUsername } from "./api"

const ADMIN_SESSION_KEY = "dashboard_admin_session"

async function sha256(value) {
  const buffer = new TextEncoder().encode(value)
  const digest = await window.crypto.subtle.digest("SHA-256", buffer)
  const bytes = Array.from(new Uint8Array(digest))
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("")
}

export async function hashAdminPassword(password) {
  return sha256(password)
}

export async function loginAdminWithCredentials(username, password) {
  const admin = await fetchAdminWithPasswordByUsername(username)
  if (!admin) throw new Error("Invalid username or password.")

  const hashed = await hashAdminPassword(password)
  if (admin.password_hash !== hashed) throw new Error("Invalid username or password.")

  const sessionData = {
    id: admin.id,
    username: admin.username,
    permissions: admin.permissions || [],
    isAdmin: true,
  }
  sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sessionData))
  return sessionData
}

export function getAdminSession() {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearAdminSession() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY)
}

export async function getAdminProfileFromSession() {
  const session = getAdminSession()
  if (!session?.id) return null
  const admin = await fetchAdminById(session.id)
  if (!admin) {
    clearAdminSession()
    return null
  }
  const merged = {
    id: admin.id,
    username: admin.username,
    permissions: admin.permissions || [],
    isAdmin: true,
  }
  sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(merged))
  return merged
}
