import { NavLink } from "react-router-dom"
import { getVisibleDashboardLinks } from "./navConfig"

export default function DashboardAside({ user }) {
  const visibleLinks = getVisibleDashboardLinks(user)
  const navClass = ({ isActive }) =>
    `focus:outline-gray-50/10 w-full flex items-center gap-1 text-[13px] font-semibold px-2.5 py-1 rounded-md transition ${isActive ? "bg-white text-[#303030]" : "text-[#303030] hover:bg-gray-100"} active:scale-[0.97] active:bg-white`

  return (
    <div className="bg-[#ebebeb] hidden md:block w-56 lg:w-60 h-full overflow-y-auto px-2.5 pt-4 pb-1">
      <div className="flex flex-col justify-between gap-4 h-full">
        <div className="flex flex-col gap-0.75">
          {visibleLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === "/dashboard"} className={navClass}>
              <link.icon className="text-lg" />
              <span className="mt-px">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}
