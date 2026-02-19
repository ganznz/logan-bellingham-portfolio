import type { Route } from "./+types/home"
import { useElementAnimations } from "~/hooks/useElementAnimations"
import { NavLink } from "react-router"
import OutlineButton from "~/components/generic/outline-button/OutlineButton"
import { useState, useEffect } from "react"

export function meta({}: Route.MetaArgs) {
  return [
    {
      title: "Logan's Portfolio",
    },
  ]
}

export default function Index() {
  const { fadeIn, slideDownFadeInSm, slideDownFadeInMed } =
    useElementAnimations()
  const [scrollY, setScrollY] = useState(0)

  // handle y-axis scroll func
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // calc backdrop opacity+blur for above the fold content, increase as user scrolls down
  const backdropOpacity = scrollY / 1000
  const backdropBlur = Math.min(scrollY / 200, 10) // px

  return (
    <>
      {/* above the fold content */}
      <section className="min-h-[calc(100dvh-5rem)] lg:min-h-[calc(100dvh-7.5rem)] flex flex-col justify-center">
        <div
          className="absolute inset-0 pointer-events-none z-9"
          style={{
            backgroundColor: `rgba(229, 229, 229, ${backdropOpacity})`,
            backdropFilter: `blur(${backdropBlur}px)`,
          }}
        />

        <h1
          className={`flex flex-col italic w-full max-w-48 lg:max-w-80 mx-auto mb-6 lg:mb-8 ${fadeIn}`}
        >
          <span className="font-light lg:font-normal text-[1.5rem] lg:text-[2.4rem]">
            Hey, I'm
          </span>
          <span className="font-normal lg:font-bold text-[3.5rem] lg:text-[6rem] text-right primary-gradient-text -translate-y-4 lg:-translate-y-7">
            Logan
          </span>
        </h1>

        {/* desc + btns */}
        <div
          className={`md:max-w-[75%] lg:max-w-[80%] xl:max-w-[60%] flex flex-col gap-4 mx-auto ${slideDownFadeInSm}`}
        >
          <p
            className={` mx-auto text-center mb-14 lg:mb-16 ${slideDownFadeInMed}`}
          >
            Welcome to my corner of the Internet, where you can find{" "}
            <NavLink
              to="/projects"
              className="primary-gradient-text italic font-bold"
            >
              projects
            </NavLink>{" "}
            I've worked on, the immeasurable pain and suffering{" "}
            <NavLink
              to="/leetcode"
              className="primary-gradient-text italic font-bold"
            >
              leetcode
            </NavLink>{" "}
            has inflicted on me, and even a glimpse of the{" "}
            <NavLink
              to="/daily-dev"
              className="primary-gradient-text italic font-bold"
            >
              things I create on a day-to-day basis!
            </NavLink>{" "}
          </p>
          <div className="flex gap-4 flex-col lg:flex-row">
            <OutlineButton
              transitionStyle="slide-up"
              className="flex-1 border-secondary text-secondary before:bg-secondary border lg:border-2 text-[0.8rem] lg:text-[1rem]"
              href="https://www.linkedin.com/in/logan-bellingham-1a366a230/"
            >
              LinkedIn
            </OutlineButton>
            <OutlineButton
              transitionStyle="slide-up"
              className="flex-1 border-secondary text-secondary before:bg-secondary border lg:border-2 text-[0.8rem] lg:text-[1rem]"
              href="https://github.com/ganznz"
            >
              GitHub
            </OutlineButton>
            <OutlineButton
              transitionStyle="slide-up"
              className="flex-1 border-secondary text-secondary before:bg-secondary border lg:border-2 text-[0.8rem] lg:text-[1rem]"
              href="mailto:loganbellinghamlb@gmail.com"
            >
              Contact Me
            </OutlineButton>
          </div>
          <OutlineButton className="border-none muted-gradient-bg text-white hover:brightness-110">
            Resume
          </OutlineButton>
        </div>
      </section>

      {/* about me - scroll to view */}
      <section>
        <h1 className="header primary-gradient-text text-center">About Me</h1>
        <p className="pb-7">
          I'm a software developer with extensive web and app development
          knowledge utilising a constantly-evolving skillset of modern,
          efficient technologies and frameworks.
        </p>
        <p>
          I adopt time-tested development philosophies & practices to projects
          with real worldly impact; focusing on creating highly usable systems
          solving <span className="font-bold text-[#FF5353]">big problems</span>{" "}
          with even{" "}
          <span className="font-bold text-[#37BB4B]  text-[1.2em]">
            BIIIIIGER SOLUTIONS!
          </span>
        </p>
        <h2 className="header-2">Skills</h2>
        <p>
          I have used many different languages and frameworks throughout my time
          as a developer, oftentimes opting for ones that fit the requirements
          of project at hand the most.
        </p>
      </section>
    </>
  )
}
