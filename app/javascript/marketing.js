// Hero demo on the marketing site: the terminal mock takes on the colours visitors pick.
document.querySelectorAll("[data-color-demo]").forEach((root) => {
  const mock = root.querySelector("[data-color-target]")
  const buttons = root.querySelectorAll("[data-color]")

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)))
      mock.style.setProperty("--mock-primary", button.dataset.color)
      mock.style.setProperty("--mock-background", button.dataset.background)
    })
  })
})

// The same demo also plays a donation: select an amount, "pay", thank-you screen, back to the start.
document.querySelectorAll("[data-pay-demo]").forEach((card) => {
  const amounts = card.querySelectorAll("[data-amount]")
  const paidAmount = card.querySelector("[data-paid-amount]")
  const screens = card.querySelectorAll("[data-screen]")
  let selected = card.querySelector('[data-amount][aria-pressed="true"]').dataset.amount
  let timers = []

  const show = (name) => screens.forEach((screen) => { screen.hidden = screen.dataset.screen !== name })

  amounts.forEach((button) => {
    button.addEventListener("click", () => {
      amounts.forEach((other) => other.setAttribute("aria-pressed", String(other === button)))
      selected = button.dataset.amount
    })
  })

  card.querySelector("[data-pay]").addEventListener("click", () => {
    timers.forEach(clearTimeout)
    paidAmount.textContent = selected
    show("processing")
    timers = [
      setTimeout(() => show("success"), 2200),
      setTimeout(() => show("form"), 5000)
    ]
  })
})

// How it works: the guarantee bars fill in once the card scrolls into view.
document.querySelectorAll("[data-guarantee]").forEach((card) => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return

  card.classList.add("will-animate")
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    card.classList.add("is-visible")
    observer.disconnect()
  }, { threshold: 0.5 })
  observer.observe(card)
})

// Signup: suggest the address from the name and check availability while typing.
function slugify(value) {
  return value
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "dj").replace(/ß/g, "ss").replace(/ı/g, "i")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/, "")
}

function startSignup(form) {
  const nameInput = form.querySelector("[data-signup-name]")
  const subdomainInput = form.querySelector("[data-signup-subdomain]")
  const status = form.querySelector("[data-signup-status]")
  const defaultHint = status.textContent
  let edited = subdomainInput.value !== ""
  let timer = null
  let request = 0

  const check = () => {
    clearTimeout(timer)
    const value = subdomainInput.value.trim()
    if (value.length < 3) {
      status.textContent = defaultHint
      delete status.dataset.state
      return
    }
    timer = setTimeout(async () => {
      const current = ++request
      try {
        const response = await fetch(`${subdomainInput.dataset.checkUrl}?subdomain=${encodeURIComponent(value)}`)
        const result = await response.json()
        if (current !== request) return
        status.textContent = result.available ? `✓ ${result.host}` : result.message
        status.dataset.state = result.available ? "ok" : "error"
      } catch {
        status.textContent = defaultHint
        delete status.dataset.state
      }
    }, 300)
  }

  nameInput.addEventListener("input", () => {
    if (edited) return
    subdomainInput.value = slugify(nameInput.value)
    check()
  })

  subdomainInput.addEventListener("input", () => {
    edited = subdomainInput.value !== ""
    subdomainInput.value = subdomainInput.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
    check()
  })

  if (subdomainInput.value) check()
}

document.querySelectorAll("[data-signup]").forEach(startSignup)
