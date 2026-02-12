import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import { getVisibleDashboardLinks } from "./navConfig"

export default function DashboardMobileNav({ user, onClose, open }) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (open) setIsAnimating(true)
  }, [open])

  const handleClose = () => {
    setIsAnimating(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const visibleLinks = getVisibleDashboardLinks(user)
  const navClass = ({ isActive }) =>
    `focus:outline-gray-50/10 w-full flex items-center gap-1 text-sm font-semibold px-2.5 py-1.5 rounded-md transition ${isActive ? "bg-white text-[#303030]" : "text-[#303030] hover:bg-gray-100"} active:scale-[0.97] active:bg-white`

  return (
    <div className={`block md:hidden w-full h-screen bg-black/40 fixed z-40 transition-opacity duration-300 ${isAnimating ? "opacity-100" : "opacity-0"}`} onClick={handleClose}>
      <div className={`w-60 bg-[#ebebeb] h-full rounded-t-xl flex flex-col transition-transform duration-300 ease-out ${isAnimating ? "translate-x-0" : "-translate-x-full"}`} onClick={(event) => event.stopPropagation()}>
        <div className="flex-1 overflow-y-auto px-4 pt-6 pb-4">
          <div className="flex flex-col gap-1.5">
            {visibleLinks.map((link) => (
              <NavLink key={link.path} to={link.path} end={link.path === "/dashboard"} className={navClass} onClick={handleClose}>
                <link.icon className="text-lg" />
                <span className="mt-px">{link.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
