"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const GLYPHS = "0123456789ABCDEF#$%&*@/!_"

/**
 * Unmistakable monospace cipher-scramble reveal (~840ms) on viewport entry
 * and hover, with a subtle cyan glow during decode. Plain text immediately
 * for reduced-motion users and screen readers.
 */
export function CipherText({
  text,
  className = "",
}: {
  text: string
  className?: string
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [display, setDisplay] = useState(text)
  const [scrambling, setScrambling] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const timerRef = useRef<number | null>(null)
  const delayRef = useRef<number | null>(null)
  const playedRef = useRef(false)

  const runScramble = useCallback(() => {
    if (prefersReducedMotion) return
    if (timerRef.current !== null) window.clearInterval(timerRef.current)

    const totalFrames = 22
    let frame = 0
    setScrambling(true)
    timerRef.current = window.setInterval(() => {
      frame += 1
      const locked = Math.floor((frame / totalFrames) * text.length)
      let out = ""
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        if (ch === " " || i < locked) {
          out += ch
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        }
      }
      setDisplay(out)
      if (frame >= totalFrames) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current)
        timerRef.current = null
        setDisplay(text)
        setScrambling(false)
      }
    }, 38)
  }, [text, prefersReducedMotion])

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !playedRef.current) {
          playedRef.current = true
          // Slight settle delay so the eye catches the scramble while scrolling.
          delayRef.current = window.setTimeout(runScramble, 140)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)

    return () => {
      io.disconnect()
      if (delayRef.current !== null) window.clearTimeout(delayRef.current)
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [runScramble, prefersReducedMotion])

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={`${className} inline-block transition-all duration-150 ${
        scrambling ? "text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.85)]" : ""
      }`}
      aria-label={text}
    >
      <span aria-hidden="true">{prefersReducedMotion ? text : display}</span>
    </span>
  )
}
