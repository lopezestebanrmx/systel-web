// Systel's site chat with R5.0, its mascot (bot: repo `asistente`). Loaded only when CHAT_URL is set in
// src/site.ts, on the home and /proyectos (vite.config.ts). It shows up only if the bot answers its
// status check; otherwise nothing changes and the floating WhatsApp button stays.
// R5.0 (public/r5/r5.js + r5.css) is fetched only then; if it fails to load, a plain chat button is used.
// No HTML from the bot or the visitor is ever parsed: text nodes only, plus https links as anchors.
// Sounds are synthesized with Web Audio (no files, no requests) after the visitor's first click.
// Styles: the .rc-* rules in src/index.css (CSP allows no inline styles).
;(() => {
  const script = document.currentScript
  const endpoint = script && script.dataset.endpoint
  if (!endpoint || !window.fetch || !window.sessionStorage) return

  const NAME = 'R5.0'
  const STORE = 'systel-chat'
  const GREETED = 'systel-r5-hola'
  const SOUND = 'systel-r5-sonido'
  const MAX = 1000
  const WELCOME = `Hola, soy ${NAME}, el asistente de Systel. Cuéntame qué tienes en mente: un sitio, un sistema, un bot de WhatsApp, diseño o un video con IA.`
  const TIP = `¡Hola! Soy ${NAME}. ¿Platicamos tu proyecto?`
  const SVG = 'http://www.w3.org/2000/svg'
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches

  const load = () => {
    try {
      return JSON.parse(sessionStorage.getItem(STORE)) || { id: null, msgs: [] }
    } catch {
      return { id: null, msgs: [] }
    }
  }
  const state = load()
  const save = () => sessionStorage.setItem(STORE, JSON.stringify(state))
  const pref = (key, value) => {
    try {
      if (value === undefined) return localStorage.getItem(key)
      localStorage.setItem(key, value)
    } catch {
      return null
    }
  }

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
  const SOUND_ON = 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11'
  const SOUND_OFF = 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6'

  /* R5.0's digital voice: short synthesized blips. Starts only after a click (browser autoplay rules). */
  const sound = (() => {
    let ctx = null
    let on = pref(SOUND) !== 'no'
    let loop = null
    const blip = (freq, dur, type, vol, delay = 0) => {
      if (!on || !ctx || ctx.state !== 'running') return
      const t = ctx.currentTime + delay
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type
      o.frequency.setValueAtTime(freq, t)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      o.connect(g).connect(ctx.destination)
      o.start(t)
      o.stop(t + dur + 0.02)
    }
    const api = {
      get on() {
        return on
      },
      unlock() {
        const AC = window.AudioContext || window.webkitAudioContext
        if (!ctx && AC) ctx = new AC()
        if (ctx && ctx.state === 'suspended') ctx.resume()
      },
      toggle() {
        on = !on
        pref(SOUND, on ? 'si' : 'no')
        if (!on) api.stopThinking()
        else api.hello()
        return on
      },
      hello() {
        blip(660, 0.07, 'triangle', 0.05)
        blip(990, 0.09, 'triangle', 0.05, 0.08)
      },
      /* While waiting for the bot: a soft processing pattern. */
      startThinking() {
        api.stopThinking()
        const tick = () => {
          blip(320 + Math.random() * 180, 0.04, 'sine', 0.035)
          blip(880 + Math.random() * 420, 0.03, 'square', 0.012, 0.11)
        }
        tick()
        loop = setInterval(tick, 480)
      },
      stopThinking() {
        clearInterval(loop)
        loop = null
      },
      /* One chirp per word while the reply types out. */
      chirp() {
        blip(520 + Math.random() * 560, 0.045, 'square', 0.022)
      },
      done() {
        blip(784, 0.06, 'triangle', 0.04)
        blip(1175, 0.08, 'triangle', 0.04, 0.07)
      },
      oops() {
        blip(330, 0.09, 'sawtooth', 0.025)
        blip(220, 0.12, 'sawtooth', 0.025, 0.1)
      },
    }
    return api
  })()

  function loadR5() {
    return new Promise((resolve) => {
      const base = new URL('/r5/', script.src)
      const css = document.createElement('link')
      css.rel = 'stylesheet'
      css.href = new URL('r5.css', base).href
      document.head.append(css)
      const js = document.createElement('script')
      js.src = new URL('r5.js', base).href
      js.onload = () => resolve(window.R5 || null)
      js.onerror = () => resolve(null)
      document.head.append(js)
    })
  }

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
    build(await loadR5())
  }

  function build(R5) {
    // Read when needed: in dev React may render the button after this script runs.
    const waHref = () => document.querySelector('[data-floating-wa]')?.getAttribute('href') || null

    /* Launcher: R5.0 standing in the corner, or a plain chat button if R5 didn't load. */
    const launcher = el('button', R5 ? 'rc-mascot' : 'rc-bubble')
    launcher.type = 'button'
    launcher.setAttribute('aria-expanded', 'false')
    launcher.setAttribute('aria-controls', 'rc-panel')
    launcher.setAttribute('aria-label', `Abrir el chat con ${NAME}, el asistente de Systel`)
    let bot = null
    let tip = null
    let busy = false
    if (R5) {
      const fig = el('span', 'rc-figure')
      const host = el('span') // r5.js styles this one (.r5, unlayered); .rc-figure places it
      fig.append(host)
      launcher.append(fig, el('span', 'rc-tag', NAME))
      tip = el('button', 'rc-tip', TIP)
      tip.type = 'button'
      tip.hidden = true
      document.body.append(tip)
      bot = R5.mount(host, { theme: 'light', bubble: false, poke: false, track: true, sign: '¡Tócame!' })
      bot.sign(true)
    } else {
      launcher.append(icon(CHAT_ICON), el('span', 'rc-bubble-text', 'Escríbenos'))
    }
    const mood = (k, ms) => {
      if (!bot) return
      bot.set(k, null)
      if (ms) setTimeout(() => bot.state === k && bot.set('listo', null), ms)
    }

    const panel = el('section', 'rc-panel')
    panel.id = 'rc-panel'
    panel.hidden = true
    panel.setAttribute('aria-label', `Chat con ${NAME}`)

    const head = el('header', 'rc-head')
    const who = el('div', 'rc-who')
    if (R5) {
      const avatar = el('span', 'rc-avatar')
      avatar.innerHTML = R5.face('listo', 'light') // our own static markup, never bot or visitor text
      who.append(avatar)
    }
    const titles = el('div')
    titles.append(
      el('p', 'rc-title', NAME),
      el('p', 'rc-sub', 'Asistente de Systel con IA. Puede equivocarse: el equipo confirma todo por WhatsApp.'),
    )
    who.append(titles)
    const tools = el('div', 'rc-tools')
    const mute = el('button', 'rc-close')
    mute.type = 'button'
    const paintMute = () => {
      mute.replaceChildren(icon(sound.on ? SOUND_ON : SOUND_OFF))
      mute.setAttribute('aria-pressed', String(!sound.on))
      mute.setAttribute('aria-label', sound.on ? `Silenciar a ${NAME}` : `Activar el sonido de ${NAME}`)
    }
    paintMute()
    const close = el('button', 'rc-close')
    close.type = 'button'
    close.setAttribute('aria-label', 'Cerrar el chat')
    close.append(icon(CLOSE_ICON))
    tools.append(mute, close)
    head.append(who, tools)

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
    document.body.append(panel, launcher)
    document.documentElement.classList.add('rc-on')
    if (R5) document.documentElement.classList.add('rc-r5')

    /** Text plus https links as anchors (never parsed as HTML). */
    function fill(div, text) {
      div.replaceChildren()
      for (const part of text.split(/(https:\/\/[^\s)]+)/)) {
        if (/^https:\/\//.test(part)) {
          const a = el('a', null, part)
          a.href = part
          a.target = '_blank'
          a.rel = 'noopener noreferrer'
          div.append(a)
        } else if (part) div.append(part)
      }
    }
    const scroll = () => (log.scrollTop = log.scrollHeight)
    function add(text, whoCls) {
      const div = el('div', `rc-msg rc-${whoCls}`)
      fill(div, text)
      log.append(div)
      scroll()
      return div
    }

    /** Types the reply out (about 2 s at most) while R5.0 talks and chirps. */
    function speak(text) {
      return new Promise((resolve) => {
        const div = add('', 'bot')
        if (reduce || !bot) {
          fill(div, text)
          sound.done()
          scroll()
          return resolve()
        }
        log.setAttribute('aria-busy', 'true') // screen readers get the whole reply once
        bot.set('listo', null)
        bot.talk(true)
        const step = Math.max(1, Math.ceil(text.length / 70))
        let i = 0
        const timer = setInterval(() => {
          const next = Math.min(text.length, i + step)
          if (/\s/.test(text.slice(i, next)) || i === 0) sound.chirp()
          i = next
          div.textContent = text.slice(0, i)
          scroll()
          if (i >= text.length) {
            clearInterval(timer)
            fill(div, text)
            log.removeAttribute('aria-busy')
            bot.talk(false)
            sound.done()
            mood('feliz', 1400)
            resolve()
          }
        }, 30)
      })
    }

    add(WELCOME, 'bot')
    for (const m of state.msgs) add(m.text, m.who)

    const open = (yes) => {
      panel.hidden = !yes
      launcher.setAttribute('aria-expanded', String(yes))
      document.documentElement.classList.toggle('rc-open', yes)
      if (tip) tip.hidden = true
      if (bot) bot.sign(!yes) // the "¡Tócame!" sign goes down while the chat is open
      if (yes) {
        sound.unlock()
        sound.hello()
        mood('saludo', 1600)
        addWaLink()
        scroll()
        input.focus()
      } else {
        mood('listo')
        launcher.focus()
      }
    }
    launcher.addEventListener('click', () => open(panel.hidden))
    if (tip) tip.addEventListener('click', () => open(true))
    close.addEventListener('click', () => open(false))
    mute.addEventListener('click', () => {
      sound.unlock()
      sound.toggle()
      paintMute()
    })
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') open(false)
    })
    input.addEventListener('focus', () => !busy && mood('escuchando'))
    input.addEventListener('blur', () => !busy && mood('listo'))
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        form.requestSubmit()
      }
    })

    // A wave and a short hello once per visit, a few seconds after the page settles. No sound: nothing clicked yet.
    if (tip && !sessionStorage.getItem(GREETED)) {
      setTimeout(() => {
        if (!panel.hidden) return
        sessionStorage.setItem(GREETED, '1')
        tip.hidden = false
        mood('saludo')
        setTimeout(() => {
          tip.hidden = true
          if (panel.hidden) mood('listo')
        }, 7000)
      }, 3500)
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const message = input.value.trim().slice(0, MAX)
      if (!message || busy) return
      busy = true
      sound.unlock()
      add(message, 'me')
      state.msgs.push({ who: 'me', text: message })
      save()
      input.value = ''
      send.disabled = true
      const typing = el('div', 'rc-msg rc-bot rc-typing')
      typing.append(el('span'), el('span'), el('span'))
      typing.setAttribute('aria-label', `${NAME} está escribiendo`)
      log.append(typing)
      scroll()
      mood('pensando')
      sound.startThinking()
      let reply
      let failed = false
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
        failed = true
        reply = `${reply || 'Algo falló.'} ${waHref() ? 'Escríbenos por WhatsApp con el enlace de abajo.' : 'Inténtalo de nuevo en un momento.'}`
      }
      sound.stopThinking()
      typing.remove()
      if (failed) {
        mood('confundido', 2500)
        sound.oops()
        add(reply, 'bot')
      } else await speak(reply)
      state.msgs.push({ who: 'bot', text: reply })
      save()
      busy = false
      send.disabled = false
      input.focus()
    })
  }

  start()
})()
