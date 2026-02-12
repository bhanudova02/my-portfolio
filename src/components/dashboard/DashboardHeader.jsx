import { useState, useRef, useEffect } from "react"
import { FaUser, FaUserCircle } from "react-icons/fa"
import { LuCheck, LuMenu } from "react-icons/lu"
import { MdInfoOutline, MdLogout } from "react-icons/md"

export default function DashboardHeader({ user, mobileNavOpen, setMobileNavOpen, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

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

      <div className="relative" ref={dropdownRef}>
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
          <>
            <div
              className="absolute w-64 bg-white rounded-md border-2 border-gray-200 z-50 top-[120%] right-0 animate-in fade-in slide-in-from-top-2 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dropdown Arrow */}
              <div className="absolute -top-1.5 right-4 w-3 h-3 bg-white border-t-2 border-l-2 border-gray-200 transform rotate-45 z-20"></div>

              {/* Header Section */}
              <div className="px-4 py-4 border-b-2 border-gray-200">
                <h2 className="text-sm font-semibold text-gray-900 truncate" title={user?.displayName || "User"}>
                  {user?.displayName || "User"}
                </h2>
                <p className="text-xs text-gray-500 truncate" title={user?.email}>
                  {user?.email || "No email"}
                </p>
              </div>



              {/* Footer Section */}
              <div className="border-t-2 border-gray-200 p-1">
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors"
                >
                  <MdLogout className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
