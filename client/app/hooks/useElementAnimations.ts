import { useState, useEffect } from "react"

export const useElementAnimations = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const slideDownFade = mounted
    ? "transition-all duration-500 ease-out translate-y-0 opacity-100"
    : "transition-all duration-500 ease-out -translate-y-full opacity-0"

  const fadeIn = mounted
    ? "transition-opacity duration-1000 ease-out opacity-100"
    : "transition-opacity duration-1000 ease-out opacity-0"

  return {
    slideDownFade,
    fadeIn,
  }
}
