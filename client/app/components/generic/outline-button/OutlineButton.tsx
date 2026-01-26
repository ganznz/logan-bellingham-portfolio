import React, { type ButtonHTMLAttributes } from "react"
import { twMerge } from "tailwind-merge"

interface IOutlineButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  href?: string
  transitionStyle?: "slide-up" | "fade-in"
}

const OutlineButton = ({
  children,
  href,
  transitionStyle = "fade-in",
  ...props
}: IOutlineButton) => {
  const classes = `relative overflow-hidden rounded-full px-12 py-2 border-primary border-2 text-color-primary transition-all duration-300 hover:text-white ${transitionStyle === "slide-up" && "before:content-[''] before:absolute before:inset-0 before:bg-primary before:translate-y-full before:transition-transform hover:before:translate-y-0 z-0 before:-z-10"} ${transitionStyle === "fade-in" && "hover:bg-primary"}`

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        role="button"
        className={twMerge(
          "inline-flex items-center justify-center",
          classes,
          { ...props }.className,
        )}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={twMerge(classes, { ...props }.className)}>
      {children}
    </button>
  )
}

export default OutlineButton
