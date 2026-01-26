import { useState, useEffect } from "react"

export const useElementAnimations = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const slideDownFadeInSm = mounted
    ? "transition-all duration-500 ease-out translate-y-0 opacity-100"
    : "transition-all duration-500 ease-out -translate-y-8 opacity-0"

  const slideDownFadeInMed = mounted
    ? "transition-all duration-500 ease-out translate-y-0 opacity-100"
    : "transition-all duration-500 ease-out -translate-y-15 opacity-0"

  const fadeIn = mounted
    ? "transition-opacity duration-1000 ease-out opacity-100"
    : "transition-opacity duration-1000 ease-out opacity-0"

  return {
    slideDownFadeInSm,
    slideDownFadeInMed,
    fadeIn,
  }
}
