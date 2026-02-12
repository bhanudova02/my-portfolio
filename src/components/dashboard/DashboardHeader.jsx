import { useState } from "react"
import { FaUser, FaUserCircle } from "react-icons/fa"
import { LuCheck, LuMenu } from "react-icons/lu"
import { MdInfoOutline, MdLogout } from "react-icons/md"

export default function DashboardHeader({ user, mobileNavOpen, setMobileNavOpen, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="bg-zinc-800 text-white px-4 py-1.5 flex items-center justify-between">
      <div className="hidden font-semibold md:flex items-center gap-1">
        <img src="/logo.png" width="100%" height="100%" className="w-5" alt="logo" />
        <h1 className="text-[14px] mt-1">
          <span> Dashboard</span>
          <span className="text-yellow-400">App</span>
        </h1>
      </div>

      <button
        onClick={() => setMobileNavOpen((prev) => !prev)}
        className={`block md:hidden text-white px-2 py-1.5 rounded-lg transition-all duration-300 ease-in-out active:scale-95 ${mobileNavOpen ? "bg-[#111111cb] shadow-sm shadow-white/60" : ""}`}
      >
        <LuMenu className="text-[22px]" />
      </button>

      <button
        onClick={() => setProfileOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 px-1.5 py-1 bg-white/5 shadow-sm border border-gray-800 hover:border-gray-600 transition-all duration-300 cursor-pointer rounded-md select-none active:scale-[0.97] active:bg-gray-700
                    ${profileOpen ? "border-zinc-700" : ""}
                `}
      >
        <div className='bg-blue-500 p-1.5 rounded-md'>
          <FaUser className='w-3 h-3 text-white' />
        </div>
        <span className="text-[12px] font-semibold tracking-wide">Profile</span>
      </button>

      {profileOpen && (
        <div className="fixed inset-0 z-50" onClick={() => setProfileOpen(false)}>
          <div
            className="absolute w-[66%] md:w-[35%] lg:w-[25%] bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 rounded-lg border border-zinc-800 text-slate-100 z-30 top-[7.5%] right-6 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <div className="absolute -top-8 -right-2 group z-40">
                <MdInfoOutline className="w-4 h-4 text-slate-400 cursor-help" />
                <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-48 p-2 bg-zinc-950 border border-zinc-700 rounded-md text-[11px] text-slate-300 shadow-lg">
                  View and manage your account details here
                </div>
              </div>
              <div className="absolute -right-12 top-2 group z-40">
                <MdInfoOutline className="w-4 h-4 text-slate-400 cursor-help" />
                <div className="absolute right-0 top-0 mt-8 hidden group-hover:block w-48 p-2 bg-zinc-950 border border-zinc-700 rounded-md text-[11px] text-slate-300 shadow-lg">
                  Account settings and information
                </div>
              </div>
              <div className="flex justify-between items-center text-xs md:text-sm font-semibold text-slate-100 p-1.5 px-2 m-1.5 bg-zinc-900/60 border border-zinc-900 rounded-md">
                <div className="flex items-center gap-1">
                  <h2>{user?.displayName || "User"} Profile</h2>
                </div>
                <LuCheck />
              </div>
            </div>

            <div className="px-3 pt-1.5 pb-3 text-xs md:text-sm space-y-1.5 text-slate-200">
              <h6>Name: <span className="font-semibold">{user?.displayName || "User"}</span></h6>
              {user?.email ? <h6>Email: <span className="font-semibold">{user.email}</span></h6> : null}
              {user?.isAdmin ? <h6>Role: <span className="font-semibold">Admin</span></h6> : null}
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="w-full text-left px-4 py-3 cursor-pointer border-t border-zinc-800 text-slate-100 hover:bg-zinc-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 rounded-b-lg"
            >
              <span className="flex items-center gap-1 text-[13px] font-bold">
                <span className="p-1 rounded-md">
                  <MdLogout className="w-4 h-4" />
                </span>
                Logout
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
