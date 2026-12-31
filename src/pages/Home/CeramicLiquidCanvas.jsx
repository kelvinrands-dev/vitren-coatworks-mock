import { useEffect, useRef } from 'react'

const MAX_TRAIL = 6
const MAX_RIPPLES = 6
const TRAIL_LIFETIME = 2.1
const RIPPLE_LIFETIME = 3.2
const TIME_WRAP = 628.3185307 // 200 * PI — keeps float precision sharp forever

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER_SOURCE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 v_uv;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_hover;
// u_trail[i] = (uv.x, uv.y, ageSeconds, strength)
uniform vec4 u_trail[${MAX_TRAIL}];
// u_ripples[i] = (uv.x, uv.y, ageSeconds, strength)
uniform vec4 u_ripples[${MAX_RIPPLES}];

vec2 toAspect(vec2 uv, float aspect) {
  return vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
}

// Smooth domain-warped ceramic liquid height field + organic hydrodynamic waves
float waterHeight(vec2 p, float t, float aspect) {
  // Continuous slow viscous studio currents
  vec2 q = vec2(
    sin(p.x * 2.0 + t * 0.30 + cos(p.y * 1.6 - t * 0.21)),
    cos(p.y * 2.2 - t * 0.26 + sin(p.x * 1.8 + t * 0.19))
  );
  vec2 r = p + 0.22 * q;

  float h = 0.0;
  h += 0.36 * sin(r.x * 3.0 + r.y * 1.6 + t * 0.38);
  h += 0.24 * cos(r.x * 4.7 - r.y * 3.2 - t * 0.48);
  h += 0.13 * sin((r.x + r.y) * 6.8 + t * 0.62);

  // Subtle viscous meniscus dimple + raised rim under active pointer
  if (u_hover > 0.002) {
    vec2 ptr = toAspect(u_pointer, aspect);
    vec2 ptrDelta = (p - ptr) + 0.065 * q;
    float dPtr = length(ptrDelta);
    float dimple = exp(-dPtr * dPtr * 13.5);
    float rim = exp(-pow(dPtr - 0.115, 2.0) * 58.0);
    h += (rim * 0.22 - dimple * 0.34) * u_hover;
  }

  // Soft velocity-weighted fluid wake along recent pointer drag
  for (int i = 0; i < ${MAX_TRAIL}; i++) {
    vec4 tr = u_trail[i];
    if (tr.w > 0.001) {
      float age = tr.z;
      float fade = exp(-age * 2.15) * tr.w;
      if (fade > 0.002) {
        vec2 tp = toAspect(tr.xy, aspect);
        vec2 trDelta = (p - tp) + 0.075 * q;
        float dTr = length(trDelta);
        float spread = 0.085 + age * 0.055;
        float env = exp(-(dTr * dTr) / (2.0 * spread * spread)) * fade;
        h += env * 0.30 * cos(dTr * 12.0 - age * 3.8);
      }
    }
  }

  // Organic domain-warped hydrodynamic tap waves (single glossy crest + soft dispersion)
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 rp = u_ripples[i];
    if (rp.w > 0.001) {
      float age = rp.z;
      if (age >= 0.0 && age < 3.2) {
        vec2 rpPos = toAspect(rp.xy, aspect);
        // Warp distance with live fluid current so wave bends organically, never a rigid compass circle
        vec2 rpDelta = (p - rpPos) + 0.09 * q;
        float dRp = length(rpDelta);
        float radius = age * 0.42;
        float bandWidth = 0.075 + age * 0.068;
        float distFromCrest = dRp - radius;
        float waveFreq = mix(20.0, 11.0, clamp(age * 0.42, 0.0, 1.0));
        float rampIn = smoothstep(0.0, 0.09, age);
        float envelope =
          exp(-age * 1.32) *
          exp(-(distFromCrest * distFromCrest) / (2.0 * bandWidth * bandWidth)) *
          rampIn *
          rp.w;
        h += cos(distFromCrest * waveFreq) * envelope * 0.64;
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
  vec3 c3 = mix(c2, crimsonGlint, smoothstep(0.54, 0.82, x) * 0.72);
  return mix(c3, titanium, smoothstep(0.78, 1.0, x));
}

void main() {
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = toAspect(v_uv, aspect);

  // Matte Graphite Deep base (#202126) — never pure #000000
  vec3 baseGraphite = vec3(0.125, 0.129, 0.149);

  // 3-tap surface normal (fast on mobile GPUs, smooth under highp + bounded u_time)
  float eps = 0.009;
  float hC = waterHeight(p, u_time, aspect);
  float hX = waterHeight(p + vec2(eps, 0.0), u_time, aspect);
  float hY = waterHeight(p + vec2(0.0, eps), u_time, aspect);

  vec2 grad = vec2(hX - hC, hY - hC) / eps;
  vec3 normal = normalize(vec3(-grad.x * 0.24, -grad.y * 0.24, 1.0));
  float slope = clamp(length(grad) * 0.21, 0.0, 1.0);

  // Grazing Fresnel + dual studio softbox reflections
  float fresnel = pow(1.0 - max(normal.z, 0.0), 1.45);
  vec3 lightDir1 = normalize(vec3(-0.22, 0.44, 0.87));
  vec3 halfVec1 = normalize(lightDir1 + vec3(0.0, 0.0, 1.0));
  float specPrimary = pow(max(dot(normal, halfVec1), 0.0), 26.0);

  vec3 lightDir2 = normalize(vec3(0.38, -0.24, 0.89));
  vec3 halfVec2 = normalize(lightDir2 + vec3(0.0, 0.0, 1.0));
  float specRim = pow(max(dot(normal, halfVec2), 0.0), 14.0);

  // Soft local pointer highlight (never a hard geometric ring)
  vec2 ptr = toAspect(u_pointer, aspect);
  float dPtr = length(p - ptr);
  float ptrEnergy = exp(-dPtr * dPtr * 9.5) * u_hover;

  // Thin-film interference driven purely by real liquid geometry & grazing light
  float filmPhase =
    0.16 +
    hC * 0.32 +
    fresnel * 0.58 +
    slope * 0.24 +
    ptrEnergy * 0.22 +
    u_time * 0.035;

  vec3 filmColor = ceramicIridescence(filmPhase);

  // Controlled luminance blend so foreground #F5F6F8 copy stays razor-legible
  float surfaceEnergy = 0.11 + 0.24 * slope + 0.34 * fresnel + 0.16 * ptrEnergy;
  float blendAmount = clamp(surfaceEnergy, 0.0, 0.62);

  vec3 color = mix(baseGraphite, filmColor * 0.72 + baseGraphite * 0.36, blendAmount);

  // Wet ceramic specular sheen catching the overhead studio softbox across liquid crests
  vec3 specTint = mix(vec3(0.86, 0.90, 0.96), filmColor, 0.42);
  color += specTint * specPrimary * (0.20 + 0.28 * slope + 0.14 * ptrEnergy);
  color += filmColor * specRim * (0.07 + 0.14 * slope);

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

    let resources = null

    const releaseResources = () => {
      if (!resources) return
      gl.deleteBuffer(resources.quadBuffer)
      gl.deleteProgram(resources.program)
      gl.deleteShader(resources.vertexShader)
      gl.deleteShader(resources.fragmentShader)
      resources = null
    }

    const initResources = () => {
      releaseResources()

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
        return false
      }

      const program = gl.createProgram()
      if (!program) {
        gl.deleteShader(vertexShader)
        gl.deleteShader(fragmentShader)
        canvas.style.opacity = '0'
        return false
      }

      gl.attachShader(program, vertexShader)
      gl.attachShader(program, fragmentShader)
      gl.linkProgram(program)

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program)
        gl.deleteShader(vertexShader)
        gl.deleteShader(fragmentShader)
        canvas.style.opacity = '0'
        return false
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

      resources = {
        vertexShader,
        fragmentShader,
        program,
        quadBuffer,
        resolutionLoc,
        timeLoc,
        pointerLoc,
        hoverLoc,
        trailLoc,
        ripplesLoc,
      }
      canvas.style.opacity = '1'
      return true
    }

    if (!initResources()) {
      return undefined
    }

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
      lastNow: performance.now(),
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
      if (!state.contextLost) {
        gl.viewport(0, 0, nextWidth, nextHeight)
      }
    }

    const advanceAges = (dt) => {
      if (dt <= 0) return
      for (let i = 0; i < MAX_TRAIL; i += 1) {
        const offset = i * 4
        if (trailData[offset + 3] > 0) {
          const nextAge = trailData[offset + 2] + dt
          if (nextAge >= TRAIL_LIFETIME) {
            trailData[offset + 3] = 0
          } else {
            trailData[offset + 2] = nextAge
          }
        }
      }
      for (let i = 0; i < MAX_RIPPLES; i += 1) {
        const offset = i * 4
        if (rippleData[offset + 3] > 0) {
          const nextAge = rippleData[offset + 2] + dt
          if (nextAge >= RIPPLE_LIFETIME) {
            rippleData[offset + 3] = 0
          } else {
            rippleData[offset + 2] = nextAge
          }
        }
      }
    }

    const drawFrame = (now) => {
      if (state.contextLost || !resources) return

      const dt = Math.min(Math.max((now - state.lastNow) * 0.001, 0), 0.05)
      state.lastNow = now
      state.elapsed = (state.elapsed + dt) % TIME_WRAP
      advanceAges(dt)

      // Smooth pointer interpolation + gentle hover decay
      const followRate = 1 - Math.exp(-dt * 11)
      const hoverRate = 1 - Math.exp(-dt * 6.5)
      state.smoothX += (state.targetX - state.smoothX) * followRate
      state.smoothY += (state.targetY - state.smoothY) * followRate
      state.hoverCurrent += (state.hoverTarget - state.hoverCurrent) * hoverRate

      gl.useProgram(resources.program)
      gl.uniform2f(resources.resolutionLoc, state.width, state.height)
      gl.uniform1f(resources.timeLoc, state.elapsed)
      gl.uniform2f(resources.pointerLoc, state.smoothX, state.smoothY)
      gl.uniform1f(resources.hoverLoc, state.hoverCurrent)
      gl.uniform4fv(resources.trailLoc, trailData)
      gl.uniform4fv(resources.ripplesLoc, rippleData)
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
      state.lastNow = performance.now()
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
      trailData[offset + 2] = 0
      trailData[offset + 3] = strength
      state.trailIndex = (state.trailIndex + 1) % MAX_TRAIL
    }

    const pushRipple = (x, y, strength) => {
      const offset = state.rippleIndex * 4
      rippleData[offset] = x
      rippleData[offset + 1] = y
      rippleData[offset + 2] = 0
      rippleData[offset + 3] = strength
      state.rippleIndex = (state.rippleIndex + 1) % MAX_RIPPLES
    }

    const handlePointerMove = (event) => {
      if (state.reducedMotion || state.contextLost) return
      const { x, y } = toUv(event.clientX, event.clientY)
      state.targetX = x
      state.targetY = y
      if (event.pointerType !== 'touch') {
        state.hoverTarget = 1
      }

      const dx = x - state.lastTrailX
      const dy = y - state.lastTrailY
      const dist = Math.hypot(dx, dy)
      if (dist > 0.022) {
        pushTrail(x, y, Math.min(1, dist * 8.5))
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
      state.lastTrailX = x
      state.lastTrailY = y
      state.hoverTarget = event.pointerType === 'touch' ? 0.85 : 1
      pushRipple(x, y, 1)
      pushTrail(x, y, 0.75)
    }

    const handlePointerUp = (event) => {
      if (event.pointerType === 'touch') {
        state.hoverTarget = 0
      }
    }

    const handlePointerLeave = () => {
      state.hoverTarget = 0
    }

    const handleVisibilityChange = () => {
      state.isTabVisible = !document.hidden
      if (state.isTabVisible) {
        state.lastNow = performance.now()
        syncSize()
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

    const handleContextRestored = () => {
      state.contextLost = false
      if (!initResources()) return
      state.lastNow = performance.now()
      syncSize()
      drawFrame(performance.now())
      scheduleNext()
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
    container.addEventListener('pointerup', handlePointerUp, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    container.addEventListener('pointercancel', handlePointerLeave, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionMedia.addEventListener('change', handleMotionChange)
    canvas.addEventListener('webglcontextlost', handleContextLost)
    canvas.addEventListener('webglcontextrestored', handleContextRestored)

    syncSize()
    drawFrame(performance.now())
    scheduleNext()

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerdown', handlePointerDown)
      container.removeEventListener('pointerup', handlePointerUp)
      container.removeEventListener('pointerleave', handlePointerLeave)
      container.removeEventListener('pointercancel', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionMedia.removeEventListener('change', handleMotionChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      releaseResources()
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
