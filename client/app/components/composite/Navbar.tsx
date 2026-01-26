import { useState } from "react"
import { NavLink } from "react-router"
import { useElementAnimations } from "~/hooks/useElementAnimations"

import { Menu, Minimize2 } from "lucide-react"

const Navbar = () => {
  const [sidebarActive, setSidebarActive] = useState(false)
  const [activeTab, setActiveTab] = useState("Home")

  const { slideDownFadeInSm } = useElementAnimations()

  const links: Record<string, { href: string }> = {
    Home: {
      href: "/",
    },
    Projects: {
      href: "/projects",
    },
    ["Daily Dev"]: {
      href: "/daily-dev",
    },
    Contents: {
      href: "/contents",
    },
  }

  return (
    <>
      {/* mobile nav */}
      <nav
        className={`lg:hidden fixed z-999 w-full h-14 flex justify-center items-center bg-white ${slideDownFadeInSm}`}
      >
        <p className="text-[1.2em]">
          LoganBelly.com
          <span className="primary-gradient-text">{links[activeTab].href}</span>
        </p>
        <button
          className="absolute right-3 flex items-center justify-center"
          onClick={() => setSidebarActive(!sidebarActive)}
        >
          <div
            className={`absolute right-3 transition-opacity duration-200 ${sidebarActive ? "opacity-0" : "opacity-100"}`}
          >
            <Menu size={22} strokeWidth={1.5} />
          </div>
          <div
            className={`absolute right-3 transition-opacity duration-200 ${sidebarActive ? "opacity-100" : "opacity-0"}`}
          >
            <Minimize2 size={22} strokeWidth={1.5} />
          </div>
        </button>
      </nav>
      {/* mobile sidebar */}
      <div
        className={`lg:hidden fixed z-998 top-0 right-0 pt-14 h-screen w-[50%] bg-white transition-transform duration-300 ${sidebarActive ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col h-full bg-white">
          {Object.entries(links).map(([name, { href }]) => {
            return (
              <NavLink
                key={name}
                to={href}
                className={({ isActive, isPending }) =>
                  `flex items-center justify-center py-3 ${isActive ? "muted-gradient-bg text-white font-bold" : "hover:bg-gray-100"} ${isActive && sidebarActive ? "-mx-2 rounded-l-lg" : "mx-0 rounded-l-none"} transition-all duration-200  `
                }
                onClick={(_e) => setActiveTab(name)}
              >
                {name.toUpperCase()}
              </NavLink>
            )
          })}
        </ul>
      </div>
      {/* mobile sidebar backdrop */}
      <div
        className={`lg:hidden absolute z-997 w-screen h-screen bg-[#d2d2d2]/80 backdrop-blur-[2px] ${sidebarActive ? "opacity-100" : "opacity-0 pointer-events-none"} transition-opacity duration-300`}
        onClick={() => setSidebarActive(false)}
      />

      {/* widescreen nav */}
      <nav
        className={`hidden fixed z-999 w-full h-14 px-32 lg:flex justify-between items-center transition-all duration-500 ${slideDownFadeInSm}`}
      >
        <p className="text-[1.4rem]">
          LoganBelly.com
          <span className="primary-gradient-text">{links[activeTab].href}</span>
        </p>
        <ul className="flex gap-10 h-full">
          {Object.entries(links).map(([name, { href }]) => {
            return (
              <NavLink
                key={name}
                to={href}
                className={({ isActive, isPending }) =>
                  `text-[1.1rem] flex items-center px-3 -mx-3 rounded-b-lg ${isActive ? "muted-gradient-bg text-white font-bold" : "hover:bg-gray-100"} transition-all duration-200`
                }
                onClick={(_e) => setActiveTab(name)}
              >
                {name.toUpperCase()}
              </NavLink>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

export default Navbar
