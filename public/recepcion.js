// Systel's site chat (the Recepción, repo `asistente`). Loaded only when CHAT_URL is set in
// src/site.ts, on the home and /proyectos (vite.config.ts). It shows up only if the bot answers its
// status check; otherwise nothing changes and the floating WhatsApp button stays.
// No HTML from the bot or the visitor is ever parsed: text nodes only, plus https links as anchors.
// Styles: the .rc-* rules in src/index.css (CSP allows no inline styles).
;(() => {
  const script = document.currentScript
  const endpoint = script && script.dataset.endpoint
  if (!endpoint || !window.fetch || !window.sessionStorage) return

  const STORE = 'systel-chat'
  const MAX = 1000
  const WELCOME =
    'Hola, soy el asistente de Systel. Cuéntame qué tienes en mente: un sitio, un sistema, un bot de WhatsApp, diseño o un video con IA.'
  const SVG = 'http://www.w3.org/2000/svg'

  const load = () => {
    try {
      return JSON.parse(sessionStorage.getItem(STORE)) || { id: null, msgs: [] }
    } catch {
      return { id: null, msgs: [] }
    }
  }
  const state = load()
  const save = () => sessionStorage.setItem(STORE, JSON.stringify(state))

  const el = (tag, cls, text) => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    if (text) e.textContent = text
    return e
  }
  const icon = (d) => {
    const s = document.createElementNS(SVG, 'svg')
    s.setAttribute('viewBox', '0 0 24 24')
    s.setAttribute('aria-hidden', 'true')
    s.setAttribute('class', 'rc-icon')
    const p = document.createElementNS(SVG, 'path')
    p.setAttribute('d', d)
    s.append(p)
    return s
  }
  const CHAT_ICON = 'M4 5h16v11H8l-4 4V5z'
  const CLOSE_ICON = 'M6 6l12 12M18 6L6 18'

  async function start() {
    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 4000)
      const res = await fetch(`${endpoint}/api/estado`, { signal: ctrl.signal })
      clearTimeout(timer)
      const data = await res.json()
      if (!res.ok || !data.abierto) return
    } catch {
      return
    }
    build()
  }

  function build() {
    // Read when needed: in dev React may render the button after this script runs.
    const waHref = () => document.querySelector('[data-floating-wa]')?.getAttribute('href') || null

    const bubble = el('button', 'rc-bubble')
    bubble.type = 'button'
    bubble.setAttribute('aria-expanded', 'false')
    bubble.setAttribute('aria-controls', 'rc-panel')
    bubble.append(icon(CHAT_ICON), el('span', 'rc-bubble-text', 'Escríbenos'))
    bubble.setAttribute('aria-label', 'Abrir el chat de Systel')

    const panel = el('section', 'rc-panel')
    panel.id = 'rc-panel'
    panel.hidden = true
    panel.setAttribute('aria-label', 'Chat de Systel')

    const head = el('header', 'rc-head')
    const titles = el('div')
    titles.append(
      el('p', 'rc-title', 'Chat de Systel'),
      el('p', 'rc-sub', 'Asistente automático con IA. Puede equivocarse: el equipo confirma todo por WhatsApp.'),
    )
    const close = el('button', 'rc-close')
    close.type = 'button'
    close.setAttribute('aria-label', 'Cerrar el chat')
    close.append(icon(CLOSE_ICON))
    head.append(titles, close)

    const log = el('div', 'rc-log')
    log.setAttribute('aria-live', 'polite')

    const form = el('form', 'rc-form')
    const input = el('textarea', 'rc-input')
    input.rows = 2
    input.maxLength = MAX
    input.required = true
    input.placeholder = 'Escribe tu mensaje'
    input.setAttribute('aria-label', 'Mensaje')
    const send = el('button', 'rc-send', 'Enviar')
    send.type = 'submit'
    form.append(input, send)

    const foot = el('p', 'rc-foot')
    const privacy = el('a', null, 'aviso de privacidad')
    privacy.href = '/aviso-de-privacidad'
    foot.append('Al escribir aceptas el ', privacy, '.')
    let waLinked = false
    const addWaLink = () => {
      const href = waHref()
      if (waLinked || !href) return
      const link = el('a', null, '¿Prefieres WhatsApp?')
      link.href = href
      link.target = '_blank'
      link.rel = 'noopener'
      foot.append(' ', link)
      waLinked = true
    }

    panel.append(head, log, form, foot)
    document.body.append(panel, bubble)
    document.documentElement.classList.add('rc-on')

    function add(text, who) {
      const div = el('div', `rc-msg rc-${who}`)
      for (const part of text.split(/(https:\/\/[^\s)]+)/)) {
        if (/^https:\/\//.test(part)) {
          const a = el('a', null, part)
          a.href = part
          a.target = '_blank'
          a.rel = 'noopener noreferrer'
          div.append(a)
        } else if (part) div.append(part)
      }
      log.append(div)
      log.scrollTop = log.scrollHeight
    }

    add(WELCOME, 'bot')
    for (const m of state.msgs) add(m.text, m.who)

    const open = (yes) => {
      panel.hidden = !yes
      bubble.setAttribute('aria-expanded', String(yes))
      document.documentElement.classList.toggle('rc-open', yes)
      if (yes) {
        addWaLink()
        log.scrollTop = log.scrollHeight
        input.focus()
      } else bubble.focus()
    }
    bubble.addEventListener('click', () => open(panel.hidden))
    close.addEventListener('click', () => open(false))
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') open(false)
    })
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        form.requestSubmit()
      }
    })

    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const message = input.value.trim().slice(0, MAX)
      if (!message || send.disabled) return
      add(message, 'me')
      state.msgs.push({ who: 'me', text: message })
      save()
      input.value = ''
      send.disabled = true
      const typing = el('div', 'rc-msg rc-bot rc-typing', 'Escribiendo…')
      log.append(typing)
      log.scrollTop = log.scrollHeight
      let reply
      try {
        const res = await fetch(`${endpoint}/api/chat`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ conversationId: state.id, message }),
        })
        const data = await res.json()
        if (res.ok) {
          state.id = data.conversationId
          reply = data.reply
        } else reply = data.error || 'Algo falló.'
      } catch {
        reply = 'No me pude conectar.'
      }
      if (!reply || reply === 'No me pude conectar.' || reply === 'Algo falló.') {
        reply = `${reply || 'Algo falló.'} ${waHref() ? 'Escríbenos por WhatsApp con el enlace de abajo.' : 'Inténtalo de nuevo en un momento.'}`
      }
      typing.remove()
      add(reply, 'bot')
      state.msgs.push({ who: 'bot', text: reply })
      save()
      send.disabled = false
      input.focus()
    })
  }

  start()
})()
