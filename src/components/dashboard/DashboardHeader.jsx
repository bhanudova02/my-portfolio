import { useState } from "react"
import { FaUser, FaUserCircle } from "react-icons/fa"
import { LuCheck, LuMenu } from "react-icons/lu"
import { MdLogout } from "react-icons/md"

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
          <div className="absolute w-[66%] md:w-[35%] lg:w-[25%] bg-white rounded-lg border border-gray-200 z-30 top-[8.5%] right-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center text-xs md:text-sm font-semibold text-gray-800 p-1.5 px-2 m-1.5 bg-gray-100 rounded-md">
              <div className="flex items-center gap-1">
                <h2>{user?.displayName || "User"} Profile</h2>
              </div>
              <LuCheck />
            </div>

            <div className="px-3 pt-1.5 pb-3 text-xs md:text-sm space-y-1.5 text-zinc-700">
              <h6>Name: <span className="font-semibold">{user?.displayName || "User"}</span></h6>
              {user?.email ? <h6>Email: <span className="font-semibold">{user.email}</span></h6> : null}
              {user?.isAdmin ? <h6>Role: <span className="font-semibold">Admin</span></h6> : null}
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="w-full text-left hover:bg-gray-100 p-1.5 cursor-pointer m-2 border-t border-gray-200 text-gray-600"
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
