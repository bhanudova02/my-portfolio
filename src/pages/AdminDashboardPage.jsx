import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../lib/firebase"

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleLogout = async () => {
    if (!auth) {
      navigate("/admin", { replace: true })
      return
    }

    setIsSigningOut(true)
    try {
      await signOut(auth)
    } finally {
      setIsSigningOut(false)
      navigate("/admin", { replace: true })
    }
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="w-[92%] max-w-6xl mx-auto py-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Admin Dashboard</h1>
            <p className="text-sm text-zinc-500 mt-1">Basic authenticated admin area.</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isSigningOut}
            className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-70 text-white text-sm font-semibold px-4 py-2.5 rounded-sm cursor-pointer transition-colors"
          >
            {isSigningOut ? "Logging out..." : "Logout"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">Total Categories</p>
            <p className="text-2xl font-bold text-zinc-800 mt-2">5</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">Published Blogs</p>
            <p className="text-2xl font-bold text-zinc-800 mt-2">4</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-sm p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">Status</p>
            <p className="text-2xl font-bold text-emerald-700 mt-2">Active</p>
          </div>
        </div>
      </section>
    </main>
  )
}
