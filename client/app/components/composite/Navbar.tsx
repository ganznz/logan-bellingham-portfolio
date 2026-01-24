import { BaselineIcon } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router"

import { Menu, Minimize2 } from "lucide-react"

const Navbar = () => {
  const [sidebarActive, setSidebarActive] = useState(false)
  const [activeTab, setActiveTab] = useState("Home")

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

  const navLinkBaseClasses = "flex items-center"

  return (
    <>
      {/* widescreen nav */}
      <nav className="hidden fixed z-999 w-screen h-14 px-32 lg:flex justify-between items-center">
        <p className="text-[1.4rem] hover:-translate-y-1 transition-all duration-200">
          LoganBelly.com
          <span className="primary-gradient">{links[activeTab].href}</span>
        </p>
        <ul className="flex gap-10 h-full">
          {Object.entries(links).map(([name, { href }]) => {
            return (
              <NavLink
                to={href}
                className={({ isActive, isPending }) =>
                  `${navLinkBaseClasses} ${isActive ? "muted-gradient text-white font-bold px-5 -mx-5 rounded-b-lg" : ""}`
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
