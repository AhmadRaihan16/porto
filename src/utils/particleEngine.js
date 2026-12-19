// Canvas 2D engine untuk Interactive Particle Network + Ripple + Parallax ringan.

const PALETTES = {
  dark: {
    gold: [212, 163, 115],
    cream: [242, 237, 228],
    emerald: [52, 211, 153],
    lineAlpha: 0.16,
    cursorLineAlpha: 0.24,
    particleAlpha: 0.58,
    rippleAlpha: 0.34,
  },
  light: {
    gold: [154, 91, 44],
    cream: [31, 51, 40],
    emerald: [5, 150, 105],
    lineAlpha: 0.12,
    cursorLineAlpha: 0.18,
    particleAlpha: 0.38,
    rippleAlpha: 0.24,
  },
}

function getConfig(width) {
  if (width < 640) return { count: 26, linkDist: 105, maxSpeed: 0.28 }
  if (width < 1024) return { count: 42, linkDist: 125, maxSpeed: 0.34 }
  return { count: 60, linkDist: 140, maxSpeed: 0.38 }
}

export function createParticleEngine({ canvas, auroraEl, getTheme }) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { destroy() {} }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  let width = window.innerWidth
  let height = window.innerHeight
  let dpr = Math.min(window.devicePixelRatio || 1, 1.75)
  let config = getConfig(width)

  let particles = []
  let ripples = []
  let rafId = 0
  let paused = document.hidden
  let scrollY = window.scrollY || 0
  let smoothScrollY = scrollY

  const pointer = {
    x: width * 0.55,
    y: height * 0.42,
    active: false,
  }

  const aurora = {
    tx: 0.58,
    ty: 0.38,
    cx: 0.58,
    cy: 0.38,
  }

  function spawnParticles(count) {
    const list = []
    for (let i = 0; i < count; i++) {
      const isGold = i % 3 !== 0
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * config.maxSpeed * 2,
        vy: (Math.random() - 0.5) * config.maxSpeed * 2,
        radius: isGold ? 1.35 + Math.random() * 1.15 : 1.05 + Math.random() * 0.9,
        tone: isGold ? 'gold' : 'cream',
        alpha: 0.55 + Math.random() * 0.45,
      })
    }
    return list
  }

  function resize() {
    width = window.innerWidth
    height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    config = getConfig(width)

    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    if (particles.length !== config.count) {
      particles = spawnParticles(config.count)
    } else {
      for (let i = 0; i < particles.length; i++) {
        particles[i].x = Math.min(particles[i].x, width)
        particles[i].y = Math.min(particles[i].y, height)
      }
    }

    if (reducedMotion) renderFrame(0)
  }

  function handlePointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return
    pointer.x = event.clientX
    pointer.y = event.clientY
    pointer.active = true
    aurora.tx = Math.min(1, Math.max(0, event.clientX / Math.max(width, 1)))
    aurora.ty = Math.min(1, Math.max(0, event.clientY / Math.max(height, 1)))
  }

  function handlePointerLeave() {
    pointer.active = false
  }

  function handlePointerDown(event) {
    if (reducedMotion) return
    const x = event.clientX
    const y = event.clientY
    ripples.push({ x, y, radius: 4, maxRadius: 155, alpha: 1 })
    if (ripples.length > 5) ripples.shift()

    // Dorongan halus pada partikel sekitar titik klik
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const py = ((p.y - smoothScrollY * 0.08) % height + height) % height
      const dx = p.x - x
      const dy = py - y
      const dist = Math.hypot(dx, dy)
      if (dist > 0 && dist < 165) {
        const force = (1 - dist / 165) * 1.45
        p.vx += (dx / dist) * force
        p.vy += (dy / dist) * force
      }
    }
  }

  function handleScroll() {
    scrollY = window.scrollY || 0
  }

  function handleVisibilityChange() {
    paused = document.hidden
    if (!paused && !reducedMotion && !rafId) {
      rafId = window.requestAnimationFrame(loop)
    }
  }

  function renderFrame(time) {
    const theme = getTheme() === 'light' ? 'light' : 'dark'
    const palette = PALETTES[theme]

    // Smooth scroll parallax
    smoothScrollY += (scrollY - smoothScrollY) * 0.08
    const parallaxOffset = smoothScrollY * 0.08

    // Smooth aurora interpolation (otomatis lembut di mobile / saat idle)
    if (!finePointer || !pointer.active) {
      const t = time * 0.00022
      aurora.tx = 0.54 + Math.cos(t) * 0.16
      aurora.ty = 0.4 + Math.sin(t * 1.3) * 0.14
    }
    aurora.cx += (aurora.tx - aurora.cx) * 0.05
    aurora.cy += (aurora.ty - aurora.cy) * 0.05

    if (auroraEl) {
      const clampedParallax = Math.max(-44, Math.min(44, -smoothScrollY * 0.035))
      auroraEl.style.setProperty('--ax', `${(aurora.cx * 100).toFixed(2)}%`)
      auroraEl.style.setProperty('--ay', `${(aurora.cy * 100).toFixed(2)}%`)
      auroraEl.style.setProperty('--py', `${clampedParallax.toFixed(1)}px`)
    }

    ctx.clearRect(0, 0, width, height)

    const linkDist = config.linkDist
    const linkDistSq = linkDist * linkDist
    const repelRadius = 135
    const drawY = new Float32Array(particles.length)

    // Update posisi & interaksi mouse
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]

      if (!reducedMotion) {
        p.x += p.vx
        p.y += p.vy

        // Redam kecepatan berlebih setelah ripple/repel agar kembali tenang
        const speed = Math.hypot(p.vx, p.vy)
        if (speed > config.maxSpeed) {
          p.vx *= 0.96
          p.vy *= 0.96
        }

        if (p.x < -10) p.x = width + 10
        else if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        else if (p.y > height + 10) p.y = -10
      }

      const sy = ((p.y - parallaxOffset) % height + height) % height
      drawY[i] = sy

      if (!reducedMotion && pointer.active && finePointer) {
        const dx = p.x - pointer.x
        const dy = sy - pointer.y
        const dist = Math.hypot(dx, dy)
        if (dist > 1 && dist < repelRadius) {
          const push = (1 - dist / repelRadius) * 0.09
          p.vx += (dx / dist) * push
          p.vy += (dy / dist) * push
        }
      }
    }

    // Garis koneksi antarpartikel
    ctx.lineWidth = 0.8
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i]
      const ay = drawY[i]

      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j]
        const dx = a.x - b.x
        const dy = ay - drawY[j]
        const distSq = dx * dx + dy * dy
        if (distSq < linkDistSq) {
          const ratio = 1 - Math.sqrt(distSq) / linkDist
          const [r, g, bl] = palette.gold
          ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${(ratio * palette.lineAlpha).toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, ay)
          ctx.lineTo(b.x, drawY[j])
          ctx.stroke()
        }
      }

      // Garis tipis dari partikel ke kursor mouse
      if (pointer.active && finePointer && !reducedMotion) {
        const mdx = a.x - pointer.x
        const mdy = ay - pointer.y
        const mDist = Math.hypot(mdx, mdy)
        if (mDist < linkDist * 1.15) {
          const ratio = 1 - mDist / (linkDist * 1.15)
          const [r, g, bl] = palette.emerald
          ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${(ratio * palette.cursorLineAlpha).toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, ay)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }
      }
    }

    // Gambar titik partikel
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const [r, g, bl] = palette[p.tone]
      ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${(p.alpha * palette.particleAlpha).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(p.x, drawY[i], p.radius, 0, Math.PI * 2)
      ctx.fill()
    }

    // Efek ripple saat klik
    if (ripples.length > 0) {
      const [r, g, bl] = palette.gold
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.radius += 3.2
        rp.alpha = Math.max(0, 1 - rp.radius / rp.maxRadius)
        if (rp.alpha <= 0.01) {
          ripples.splice(i, 1)
          continue
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${(rp.alpha * palette.rippleAlpha).toFixed(3)})`
        ctx.lineWidth = 1.15
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
  }

  function loop(time) {
    rafId = 0
    if (paused) return
    renderFrame(time)
    rafId = window.requestAnimationFrame(loop)
  }

  let resizeTimer = 0
  function handleResize() {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(resize, 120)
  }

  resize()

  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)

  if (finePointer && !reducedMotion) {
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
  }

  if (reducedMotion) {
    renderFrame(0)
  } else if (!paused) {
    rafId = window.requestAnimationFrame(loop)
  }

  return {
    refreshTheme() {
      if (reducedMotion) renderFrame(0)
    },
    destroy() {
      window.clearTimeout(resizeTimer)
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
    },
  }
}
