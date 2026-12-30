"use client"

import { useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_intensity;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv - 0.5;
  p.x *= u_res.x / max(u_res.y, 1.0);

  vec2 m = u_mouse - 0.5;
  m.x *= u_res.x / max(u_res.y, 1.0);

  float dMouse = length(p - m);
  float glow = exp(-dMouse * 4.2) * 0.42;

  float wave = sin(p.x * 8.0 + u_time * 0.7) * cos(p.y * 8.0 - u_time * 0.5);
  float sweep = smoothstep(0.08, 0.0, abs(fract((uv.x * 0.65 - uv.y * 0.35) - u_time * 0.09) - 0.5));

  vec2 gridUv = fract(uv * vec2(18.0, 10.0));
  float gridLine = smoothstep(0.95, 1.0, gridUv.x) + smoothstep(0.95, 1.0, gridUv.y);

  vec3 emerald = vec3(0.06, 0.72, 0.50);
  vec3 cyan = vec3(0.13, 0.83, 0.93);

  vec3 col = vec3(0.0);
  col += emerald * (gridLine * 0.14 + max(wave, 0.0) * 0.06);
  col += cyan * (glow + sweep * 0.14);

  float alpha = clamp((gridLine * 0.18 + glow * 0.8 + sweep * 0.12 + max(wave, 0.0) * 0.05) * u_intensity, 0.0, 0.55);
  gl_FragColor = vec4(col, alpha);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Single-quad GLSL fragment shader overlay for cards/backgrounds.
 * Zero 3D geometry overhead, pauses off-screen via IntersectionObserver,
 * gracefully degrades to a subtle CSS glow if WebGL is unavailable.
 */
export function GlslShaderSurface({
  className = "",
  intensity,
}: {
  className?: string
  intensity?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [fallback, setFallback] = useState(false)

  const resolvedIntensity = intensity ?? 0.85

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    })
    if (!gl) {
      setFallback(true)
      return
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) {
      setFallback(true)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      setFallback(true)
      return
    }
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true)
      return
    }

    gl.useProgram(program)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const posLoc = gl.getAttribLocation(program, "a_pos")
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, "u_res")
    const uMouse = gl.getUniformLocation(program, "u_mouse")
    const uTime = gl.getUniformLocation(program, "u_time")
    const uIntensity = gl.getUniformLocation(program, "u_intensity")

    const pointer = { x: 0.5, y: 0.5 }
    let inView = true
    let destroyed = false
    let rafId: number | null = null
    const start = performance.now()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const draw = (now: number) => {
      rafId = null
      if (destroyed || !inView) return
      const t = prefersReducedMotion ? 1.2 : (now - start) * 0.001
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform2f(uMouse, pointer.x, pointer.y)
      gl.uniform1f(uTime, t)
      gl.uniform1f(uIntensity, resolvedIntensity)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    resize()
    draw(start)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width)
      pointer.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height)
      if (prefersReducedMotion && inView) draw(start)
    }

    const parent = canvas.parentElement
    parent?.addEventListener("pointermove", onMove)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView && !prefersReducedMotion && rafId === null) {
        rafId = window.requestAnimationFrame(draw)
      }
    })
    io.observe(canvas)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      parent?.removeEventListener("pointermove", onMove)
      ro.disconnect()
      io.disconnect()
      gl.deleteBuffer(buf)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [prefersReducedMotion, resolvedIntensity])

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.16),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(34,211,238,0.14),transparent_55%)] ${className}`}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  )
}
