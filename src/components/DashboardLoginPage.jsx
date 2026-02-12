import { useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"

const DASHBOARD_SESSION_KEY = "dashboard_is_logged_in"
const DASHBOARD_USERNAME = "john"
const DASHBOARD_PASSWORD = "john@123"

export default function DashboardLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const isAuthenticated = typeof window !== "undefined" && localStorage.getItem(DASHBOARD_SESSION_KEY) === "true"

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (username === DASHBOARD_USERNAME && password === DASHBOARD_PASSWORD) {
      localStorage.setItem(DASHBOARD_SESSION_KEY, "true")
      const redirectTo = location.state?.from?.pathname || "/dashboard"
      navigate(redirectTo, { replace: true })
      return
    }

    setErrorMessage("Invalid username or password.")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Login</h1>
        <p className="text-sm text-slate-500 mt-2">Login to access the dashboard.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value)
                if (errorMessage) setErrorMessage("")
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (errorMessage) setErrorMessage("")
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 transition-colors"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  )
}

