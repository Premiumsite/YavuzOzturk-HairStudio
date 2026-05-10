const nav = document.getElementById("navbar")
const scrollLine = document.getElementById("scrollLine")
const glow = document.querySelector(".cursor-glow")
let lastY = window.scrollY

window.addEventListener("scroll", () => {
  const y = window.scrollY
  nav.classList.toggle("nav-hide", y > lastY && y > 130)
  lastY = y

  const max = document.documentElement.scrollHeight - innerHeight
  scrollLine.style.width = `${Math.min(100, Math.max(0, y / max * 100))}%`

  const hero = document.querySelector("[data-parallax]")
  if (hero && innerWidth > 900) {
    hero.style.backgroundPosition = `center calc(50% + ${y * 0.08}px)`
  }
}, { passive: true })

window.addEventListener("mousemove", e => {
  if (!glow) return
  glow.style.left = e.clientX + "px"
  glow.style.top = e.clientY + "px"
})

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show")
      revealObserver.unobserve(entry.target)
    }
  })
}, { threshold: 0.14 })

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el))

document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect()
    card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`)
    card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`)
  })
})

document.querySelectorAll(".magnetic").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const r = btn.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2
    const y = e.clientY - r.top - r.height / 2
    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px) translateY(-3px)`
  })
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = ""
  })
})

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return
    const el = entry.target
    const target = parseFloat(el.dataset.count)
    const decimal = String(target).includes(".")
    const start = performance.now()
    const duration = 1500

    function tick(now) {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const val = target * eased
      el.textContent = decimal ? val.toFixed(1) : Math.round(val) + (target === 100 ? "%" : "")
      if (p < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
    counterObserver.unobserve(el)
  })
}, { threshold: 0.65 })

document.querySelectorAll("[data-count]").forEach(el => counterObserver.observe(el))
