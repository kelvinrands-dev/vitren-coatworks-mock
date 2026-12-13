import { useEffect, useRef } from 'react'

const MAX_TRAIL = 6
const MAX_RIPPLES = 6

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER_SOURCE = `
precision mediump float;

varying vec2 v_uv;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_hover;
uniform vec4 u_trail[${MAX_TRAIL}];
uniform vec4 u_ripples[${MAX_RIPPLES}];

vec2 toAspect(vec2 uv, float aspect) {
  return vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
}

// 3-octave domain-warped watery height field + pointer wake + damped ripples
float waterHeight(vec2 p, float t, float aspect) {
  // Gentle continuous ambient currents
  vec2 q = vec2(
    sin(p.x * 2.1 + t * 0.34 + cos(p.y * 1.7 - t * 0.23)),
    cos(p.y * 2.3 - t * 0.29 + sin(p.x * 1.9 + t * 0.21))
  );
  vec2 r = p + 0.22 * q;

  float h = 0.0;
  h += 0.36 * sin(r.x * 3.1 + r.y * 1.7 + t * 0.42);
  h += 0.24 * cos(r.x * 4.9 - r.y * 3.4 - t * 0.53);
  h += 0.14 * sin((r.x + r.y) * 7.2 + t * 0.68);

  // Exact pointer indentation + local liquid swell
  vec2 ptr = toAspect(u_pointer, aspect);
  float dPtr = length(p - ptr);
  float ptrField = exp(-dPtr * dPtr * 18.0) * u_hover;
  h += ptrField * 0.52 * sin(dPtr * 18.0 - t * 2.8);
  h -= ptrField * 0.28;

  // Velocity-weighted fluid wake along recent pointer path
  for (int i = 0; i < ${MAX_TRAIL}; i++) {
    vec4 tr = u_trail[i];
    if (tr.w > 0.001) {
      float age = max(0.0, t - tr.z);
      float fade = exp(-age * 2.35) * tr.w;
      if (fade > 0.002) {
        vec2 tp = toAspect(tr.xy, aspect);
        float dTr = length(p - tp);
        h += exp(-dTr * dTr * 26.0) * fade * 0.34 * cos(dTr * 14.0 - age * 4.5);
      }
    }
  }

  // Click / tap expanding damped concentric ripples
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 rp = u_ripples[i];
    if (rp.w > 0.001) {
      float age = t - rp.z;
      if (age >= 0.0 && age < 3.4) {
        vec2 rpPos = toAspect(rp.xy, aspect);
        float dRp = length(p - rpPos);
        float radius = age * 0.58;
        float envelope = exp(-age * 1.45) * exp(-abs(dRp - radius) * 9.5) * rp.w;
        h += sin((dRp - radius) * 34.0) * envelope * 0.62;
      }
    }
  }

  return h;
}

// Calibrated Ceramic SiO2 Flash thin-film interference palette:
// Cool Titanium Silver -> Ice Cyan -> Pearl Violet -> Subtle Crimson Edge Glint
vec3 ceramicIridescence(float phase) {
  vec3 titanium = vec3(0.608, 0.647, 0.722);
  vec3 iceCyan = vec3(0.220, 0.741, 0.973);
  vec3 pearlViolet = vec3(0.545, 0.486, 0.965);
  vec3 crimsonGlint = vec3(0.902, 0.067, 0.082);

  float x = fract(phase);
  vec3 c1 = mix(titanium, iceCyan, smoothstep(0.0, 0.28, x));
  vec3 c2 = mix(c1, pearlViolet, smoothstep(0.24, 0.58, x));
  vec3 c3 = mix(c2, crimsonGlint, smoothstep(0.54, 0.82, x) * 0.75);
  return mix(c3, titanium, smoothstep(0.78, 1.0, x));
}

void main() {
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = toAspect(v_uv, aspect);

  // Matte Graphite Deep base (#202126) — never pure #000000
  vec3 baseGraphite = vec3(0.125, 0.129, 0.149);

  // Finite-difference surface normal for physical liquid refraction/reflection
  float eps = 0.008;
  float hC = waterHeight(p, u_time, aspect);
  float hX = waterHeight(p + vec2(eps, 0.0), u_time, aspect);
  float hY = waterHeight(p + vec2(0.0, eps), u_time, aspect);

  vec2 grad = vec2(hX - hC, hY - hC) / eps;
  vec3 normal = normalize(vec3(-grad.x * 0.22, -grad.y * 0.22, 1.0));
  float slope = clamp(length(grad) * 0.18, 0.0, 1.0);

  // Grazing Fresnel term + overhead studio softbox directional reflection
  float fresnel = pow(1.0 - max(normal.z, 0.0), 1.45);
  vec3 lightDir = normalize(vec3(-0.18, 0.42, 0.89));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float specular = pow(max(dot(normal, halfVec), 0.0), 22.0);

  // Local pointer & ripple energy boosts thin-film color shift at point of contact
  vec2 ptr = toAspect(u_pointer, aspect);
  float dPtr = length(p - ptr);
  float ptrEnergy = exp(-dPtr * dPtr * 11.5) * u_hover;

  float rippleEnergy = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 rp = u_ripples[i];
    if (rp.w > 0.001) {
      float age = u_time - rp.z;
      if (age >= 0.0 && age < 3.4) {
        vec2 rpPos = toAspect(rp.xy, aspect);
        float dRp = length(p - rpPos);
        float radius = age * 0.58;
        rippleEnergy += exp(-age * 1.5) * exp(-abs(dRp - radius) * 11.0) * rp.w;
      }
    }
  }
  rippleEnergy = clamp(rippleEnergy, 0.0, 1.0);

  // Thin-film phase shifts organically with wave height, normal slope, and cursor position
  float filmPhase =
    0.18 +
    hC * 0.34 +
    fresnel * 0.52 +
    ptrEnergy * 0.58 +
    rippleEnergy * 0.48 +
    u_time * 0.04;

  vec3 filmColor = ceramicIridescence(filmPhase);

  // Controlled luminance blend so foreground #F5F6F8 copy stays razor-legible
  float ambientStrength = 0.11 + 0.16 * slope + 0.22 * fresnel;
  float interactiveStrength = 0.36 * ptrEnergy + 0.38 * rippleEnergy;
  float blendAmount = clamp(ambientStrength + interactiveStrength, 0.0, 0.68);

  vec3 color = mix(baseGraphite, filmColor * 0.72 + baseGraphite * 0.35, blendAmount);

  // Crisp studio softbox specular sheen across liquid crests
  vec3 specTint = mix(vec3(0.84, 0.88, 0.94), filmColor, 0.45);
  color += specTint * specular * (0.14 + 0.22 * ptrEnergy + 0.24 * rippleEnergy);

  // Subtle overhead studio bay vignette
  float overheadGlow = exp(-dot(p - vec2(0.0, 0.22), p - vec2(0.0, 0.22)) * 1.15);
  color += vec3(0.028, 0.031, 0.038) * overheadGlow;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`

function compileShader(gl, type, source) {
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

export default function CeramicLiquidCanvas({ containerRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef?.current
    if (!canvas || !container) return undefined

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
    })

    if (!gl) {
      canvas.style.opacity = '0'
      return undefined
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE)
    const fragmentShader = compileShader(
      gl,
      gl.FRAGMENT_SHADER,
      FRAGMENT_SHADER_SOURCE,
    )

    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader)
      if (fragmentShader) gl.deleteShader(fragmentShader)
      canvas.style.opacity = '0'
      return undefined
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
      canvas.style.opacity = '0'
      return undefined
    }

    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
      canvas.style.opacity = '0'
      return undefined
    }

    const quadBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const positionLoc = gl.getAttribLocation(program, 'a_position')
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution')
    const timeLoc = gl.getUniformLocation(program, 'u_time')
    const pointerLoc = gl.getUniformLocation(program, 'u_pointer')
    const hoverLoc = gl.getUniformLocation(program, 'u_hover')
    const trailLoc = gl.getUniformLocation(program, 'u_trail[0]')
    const ripplesLoc = gl.getUniformLocation(program, 'u_ripples[0]')

    gl.useProgram(program)
    gl.enableVertexAttribArray(positionLoc)
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0)

    const coarseMedia = window.matchMedia('(pointer: coarse)')
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')

    const trailData = new Float32Array(MAX_TRAIL * 4)
    const rippleData = new Float32Array(MAX_RIPPLES * 4)

    const state = {
      rafId: 0,
      isVisible: true,
      isTabVisible: !document.hidden,
      contextLost: false,
      reducedMotion: motionMedia.matches,
      startTime: performance.now(),
      elapsed: 0,
      targetX: 0.5,
      targetY: 0.5,
      smoothX: 0.5,
      smoothY: 0.5,
      lastTrailX: 0.5,
      lastTrailY: 0.5,
      hoverTarget: 0,
      hoverCurrent: 0,
      trailIndex: 0,
      rippleIndex: 0,
      width: 1,
      height: 1,
    }

    const syncSize = () => {
      const rect = container.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const maxDpr = coarseMedia.matches ? 1.0 : 1.35
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      const nextWidth = Math.max(1, Math.round(rect.width * dpr))
      const nextHeight = Math.max(1, Math.round(rect.height * dpr))

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth
        canvas.height = nextHeight
      }
      state.width = nextWidth
      state.height = nextHeight
      gl.viewport(0, 0, nextWidth, nextHeight)
    }

    const drawFrame = (now) => {
      if (state.contextLost) return

      state.elapsed = (now - state.startTime) * 0.001

      // Smooth pointer interpolation + hover decay
      state.smoothX += (state.targetX - state.smoothX) * 0.16
      state.smoothY += (state.targetY - state.smoothY) * 0.16
      state.hoverCurrent += (state.hoverTarget - state.hoverCurrent) * 0.1

      gl.useProgram(program)
      gl.uniform2f(resolutionLoc, state.width, state.height)
      gl.uniform1f(timeLoc, state.elapsed)
      gl.uniform2f(pointerLoc, state.smoothX, state.smoothY)
      gl.uniform1f(hoverLoc, state.hoverCurrent)
      gl.uniform4fv(trailLoc, trailData)
      gl.uniform4fv(ripplesLoc, rippleData)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const scheduleNext = () => {
      if (
        state.rafId !== 0 ||
        state.reducedMotion ||
        state.contextLost ||
        !state.isVisible ||
        !state.isTabVisible
      ) {
        return
      }
      state.rafId = window.requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      if (state.rafId !== 0) {
        window.cancelAnimationFrame(state.rafId)
        state.rafId = 0
      }
    }

    const tick = (now) => {
      state.rafId = 0
      if (
        state.reducedMotion ||
        state.contextLost ||
        !state.isVisible ||
        !state.isTabVisible
      ) {
        return
      }
      drawFrame(now)
      scheduleNext()
    }

    const toUv = (clientX, clientY) => {
      const rect = container.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return { x: 0.5, y: 0.5 }
      const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      const y = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height))
      return { x, y }
    }

    const pushTrail = (x, y, strength) => {
      const offset = state.trailIndex * 4
      trailData[offset] = x
      trailData[offset + 1] = y
      trailData[offset + 2] = (performance.now() - state.startTime) * 0.001
      trailData[offset + 3] = strength
      state.trailIndex = (state.trailIndex + 1) % MAX_TRAIL
    }

    const pushRipple = (x, y, strength) => {
      const offset = state.rippleIndex * 4
      rippleData[offset] = x
      rippleData[offset + 1] = y
      rippleData[offset + 2] = (performance.now() - state.startTime) * 0.001
      rippleData[offset + 3] = strength
      state.rippleIndex = (state.rippleIndex + 1) % MAX_RIPPLES
    }

    const handlePointerMove = (event) => {
      if (state.reducedMotion || state.contextLost) return
      const { x, y } = toUv(event.clientX, event.clientY)
      state.targetX = x
      state.targetY = y
      state.hoverTarget = 1

      const dx = x - state.lastTrailX
      const dy = y - state.lastTrailY
      const dist = Math.hypot(dx, dy)
      if (dist > 0.022) {
        pushTrail(x, y, Math.min(1, dist * 9))
        state.lastTrailX = x
        state.lastTrailY = y
      }
    }

    const handlePointerDown = (event) => {
      if (state.reducedMotion || state.contextLost) return
      const { x, y } = toUv(event.clientX, event.clientY)
      state.targetX = x
      state.targetY = y
      state.smoothX = x
      state.smoothY = y
      state.hoverTarget = 1
      pushRipple(x, y, 1)
      pushTrail(x, y, 0.9)
    }

    const handlePointerLeave = () => {
      state.hoverTarget = 0
    }

    const handleVisibilityChange = () => {
      state.isTabVisible = !document.hidden
      if (state.isTabVisible) {
        scheduleNext()
      } else {
        stopLoop()
      }
    }

    const handleMotionChange = (event) => {
      state.reducedMotion = event.matches
      if (state.reducedMotion) {
        stopLoop()
        state.hoverTarget = 0
        state.hoverCurrent = 0
        drawFrame(performance.now())
      } else {
        scheduleNext()
      }
    }

    const handleContextLost = (event) => {
      event.preventDefault()
      state.contextLost = true
      stopLoop()
      canvas.style.opacity = '0'
    }

    const resizeObserver = new ResizeObserver(() => {
      syncSize()
      if (state.reducedMotion) {
        drawFrame(performance.now())
      }
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        state.isVisible = entry.isIntersecting
        if (state.isVisible) {
          scheduleNext()
        } else {
          stopLoop()
        }
      },
      { rootMargin: '120px 0px' },
    )
    intersectionObserver.observe(container)

    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerdown', handlePointerDown, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    container.addEventListener('pointercancel', handlePointerLeave, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionMedia.addEventListener('change', handleMotionChange)
    canvas.addEventListener('webglcontextlost', handleContextLost)

    syncSize()
    drawFrame(performance.now())
    scheduleNext()

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerdown', handlePointerDown)
      container.removeEventListener('pointerleave', handlePointerLeave)
      container.removeEventListener('pointercancel', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionMedia.removeEventListener('change', handleMotionChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      gl.deleteBuffer(quadBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
    }
  }, [containerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
