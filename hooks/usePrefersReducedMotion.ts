"use client"

import { useCallback, useEffect, useState } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"
const STORAGE_KEY = "pb_motion_override"
const CHANGE_EVENT = "pb-motion-change"

export type MotionOverride = "full" | "reduce" | null

export function getMotionOverride(): MotionOverride {
  if (typeof window === "undefined") return null
  try {
    const val = window.localStorage.getItem(STORAGE_KEY)
    return val === "full" || val === "reduce" ? val : null
  } catch {
    return null
  }
}

export function shouldReduceMotion(): boolean {
  if (typeof window === "undefined") return false
  const override = getMotionOverride()
  if (override === "full") return false
  if (override === "reduce") return true
  return window.matchMedia(QUERY).matches
}

export function applyMotionDataset(): void {
  if (typeof document === "undefined") return
  const override = getMotionOverride()
  if (override === "full") {
    document.documentElement.dataset.motion = "full"
  } else if (override === "reduce") {
    document.documentElement.dataset.motion = "reduce"
  } else {
    delete document.documentElement.dataset.motion
  }
}

export function setMotionOverride(next: MotionOverride): void {
  if (typeof window === "undefined") return
  try {
    if (next === null) {
      window.localStorage.removeItem(STORAGE_KEY)
    } else {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  } catch {
    /* ignore storage failures (private browsing, etc.) */
  }
  applyMotionDataset()
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/**
 * Tracks whether reduced motion is currently active (respecting OS
 * `prefers-reduced-motion: reduce` by default, while honoring an explicit
 * user override stored in localStorage via `setMotionOverride`).
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    applyMotionDataset()
    const mediaQuery = window.matchMedia(QUERY)
    const sync = () => setPrefersReducedMotion(shouldReduceMotion())
    sync()

    mediaQuery.addEventListener("change", sync)
    window.addEventListener(CHANGE_EVENT, sync)
    return () => {
      mediaQuery.removeEventListener("change", sync)
      window.removeEventListener(CHANGE_EVENT, sync)
    }
  }, [])

  return prefersReducedMotion
}

/**
 * Hook for the Header FX toggle so users on Windows (where OS animation
 * settings or corporate IT policies often flip `prefers-reduced-motion`
 * to `reduce`) can opt into full effects with one click.
 */
export function useMotionControl() {
  const [state, setState] = useState({
    systemReduced: false,
    effectiveReduced: false,
  })

  useEffect(() => {
    applyMotionDataset()
    const mediaQuery = window.matchMedia(QUERY)
    const sync = () =>
      setState({
        systemReduced: mediaQuery.matches,
        effectiveReduced: shouldReduceMotion(),
      })
    sync()

    mediaQuery.addEventListener("change", sync)
    window.addEventListener(CHANGE_EVENT, sync)
    return () => {
      mediaQuery.removeEventListener("change", sync)
      window.removeEventListener(CHANGE_EVENT, sync)
    }
  }, [])

  const toggle = useCallback(() => {
    setMotionOverride(shouldReduceMotion() ? "full" : "reduce")
  }, [])

  return { ...state, toggle }
}
