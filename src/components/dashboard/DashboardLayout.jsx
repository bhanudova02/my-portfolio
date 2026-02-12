import { useState } from "react"
import { Outlet, useOutletContext } from "react-router-dom"
import DashboardAside from "./DashboardAside"
import DashboardHeader from "./DashboardHeader"
import DashboardMobileNav from "./DashboardMobileNav"
import { clearAdminSession } from "../../lib/adminAuth"
import { supabase } from "../../lib/supabase"

export default function DashboardLayout() {
  const { user } = useOutletContext()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const handleLogout = async () => {
    if (user?.isAdmin) {
      clearAdminSession()
      window.location.href = "/dashboard/admin-login"
      return
    }

    await supabase.auth.signOut()
    window.location.href = "/dashboard/login"
  }

  return (
    <div className="bg-zinc-800 h-screen flex flex-col relative">
      <DashboardHeader
        user={user}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
        onLogout={handleLogout}
      />

      <div className="flex flex-1 overflow-hidden rounded-t-xl">
        <DashboardAside user={user} />
        {mobileNavOpen ? (
          <DashboardMobileNav user={user} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
        ) : null}

        <div className="bg-gray-100 h-full flex flex-1 overflow-y-auto only-scroll-width px-6 pt-4">
          <div className="w-full">
            <Outlet context={{ user }} />
            <div className="pt-4" />
          </div>
        </div>
      </div>
    </div>
  )
}
