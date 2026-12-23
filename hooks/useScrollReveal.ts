"use client"

import { useEffect, useRef } from "react"
import { shouldReduceMotion } from "./usePrefersReducedMotion"

/**
 * useScrollReveal
 * Attaches an IntersectionObserver to all elements matching `selector`
 * inside the given `containerRef`. When an element enters the viewport
 * it receives the class `scroll-revealed`; the CSS handles the animation.
 *
 * Usage:
 *   const ref = useScrollReveal<HTMLDivElement>()
 *   return <section ref={ref} className="scroll-reveal-container">...</section>
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.06) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const elements = Array.from(container.querySelectorAll<HTMLElement>(".scroll-reveal"))
    if (elements.length === 0) return

    const prefersReduced = shouldReduceMotion()
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add("scroll-revealed"))
      return
    }

    const revealInView = () => {
      const vh = window.innerHeight || 800
      for (const el of elements) {
        if (el.classList.contains("scroll-revealed")) continue
        const rect = el.getBoundingClientRect()
        // Reveal anything already scrolled past or entering the viewport
        if (rect.top < vh - 16) {
          el.classList.add("scroll-revealed")
          observer.unobserve(el)
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: "0px 0px -16px 0px" }
    )

    elements.forEach((el) => observer.observe(el))
    // Immediately reveal elements already visible or scrolled past on mount/jump
    revealInView()
    window.addEventListener("scroll", revealInView, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", revealInView)
    }
  }, [threshold])

  return ref
}
