/*
 * R5.0 · the mascot of Systel's site chat (public/recepcion.js loads it only when the chat is on).
 * Adapted from the brand kit (Pictures/Systel/marca-2026/bot-r5): studio phrases instead of repair ones,
 * light theme by default and talk(on) to move the mouth while the chat types a reply.
 * Componente sin dependencias. Funciona como <script src="r5.js"> (window.R5)
 * o con require() en Node (para exportar SVG estáticos).
 *
 *   const bot = R5.mount(document.getElementById('r5'), { theme: 'light', bubble: true });
 *   bot.set('pensando');                 // cambia expresión (dice su frase por defecto)
 *   bot.set('feliz', 'Texto propio');     // expresión + frase
 *   bot.set('listo', null);               // expresión sin hablar
 *   bot.say('Hola', () => {});            // habla (boca animada) y avisa al terminar
 *   bot.theme('dark');                    // cambia de versión sin perder el estado
 *   bot.destroy();
 *
 * Sin estilos inline ni eval: compatible con una CSP estricta ('self').
 */
(function (root) {
  'use strict';

  /* Dos versiones. dark = guía de marca 2026. light = tokens de systelmty (src/index.css). */
  const THEMES = {
    dark: {
      glow: '#22D3EE', glowA: 0.22, floor: '#22D3EE', floorA: 0.3,
      shellA: '#22345A', shellB: '#0E1930', bodyA: '#1B2740', bodyB: '#0B1220',
      line: '#2F6BFF', hi: '#6E9BFF', hiA: 0.55,
      visor: '#05080F', visorLine: '#1B2740', eye: '#22D3EE', socket: '#05080F',
      tool: '#8D9AB3', toolTip: '#E8F1FF', zz: '#8D9AB3', ant: '#22D3EE', antOff: '#1B2740'
    },
    light: {
      glow: '#22D3EE', glowA: 0.16, floor: '#0B1220', floorA: 0.12,
      shellA: '#FFFFFF', shellB: '#DCE6F7', bodyA: '#F2F6FC', bodyB: '#D5DFEE',
      line: '#2659E6', hi: '#9DB8FF', hiA: 0.6,
      visor: '#0B1220', visorLine: '#1B2740', eye: '#22D3EE', socket: '#0B1220',
      tool: '#556179', toolTip: '#B8C3D6', zz: '#556179', ant: '#22D3EE', antOff: '#B8C3D6'
    }
  };

  const MOUTH = {
    smile: ['M184 202 Q200 214 216 202', false],
    big:   ['M180 199 Q200 224 220 199 Z', true],
    o:     ['M193 206 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0', true],
    flat:  ['M188 206 L212 206', false],
    wavy:  ['M180 207 q5 -6 10 0 t10 0 t10 0 t10 0', false],
    sleep: ['M191 207 Q200 211 209 207', false],
    talk:  ['M186 200 Q200 216 214 200 Z', true]
  };

  /* Expresiones: n = nombre visible, e = ojos (uno o [izq, der]), m = boca, say = frase por defecto. */
  const STATES = {
    listo:       { n: 'Listo',       e: { t: 'open', w: 30, h: 42 }, m: 'smile', say: 'Hola, soy R5.0, el asistente de Systel.' },
    saludo:      { n: 'Saludo',      e: { t: 'arc' },                m: 'big',   say: '¡Hola! ¿Platicamos tu proyecto?' },
    escuchando:  { n: 'Escuchando',  e: { t: 'open', w: 34, h: 48 }, m: 'o',     say: 'Te escucho.' },
    pensando:    { n: 'Pensando',    e: { t: 'open', w: 26, h: 34, dx: 9, dy: -10 }, m: 'flat', say: 'Déjame pensarlo…' },
    diagnostico: { n: 'Diagnóstico', e: { t: 'open', w: 42, h: 10 }, m: 'flat',  say: 'Analizando…' },
    feliz:       { n: 'Feliz',       e: { t: 'arc' },                m: 'big',   say: '¡Listo!' },
    confundido:  { n: 'Confundido',  e: [{ t: 'open', w: 30, h: 42 }, { t: 'open', w: 22, h: 24, dy: -6 }], m: 'wavy', say: 'Mmm, algo falló.' },
    dormido:     { n: 'En pausa',    e: { t: 'line' },               m: 'sleep', say: 'Estoy en pausa. Escríbenos por WhatsApp.' }
  };

  const ISO = [
    '93.86,43 108.58,51.5 108.58,68.5 93.86,77 79.14,68.5 79.14,51.5',
    '76.93,72.33 91.65,80.83 91.65,97.83 76.93,106.33 62.21,97.83 62.21,80.83',
    '43.07,72.33 57.79,80.83 57.79,97.83 43.07,106.33 28.35,97.83 28.35,80.83',
    '26.14,43 40.86,51.5 40.86,68.5 26.14,77 11.42,68.5 11.42,51.5',
    '43.07,13.68 57.79,22.18 57.79,39.18 43.07,47.68 28.35,39.18 28.35,22.18',
    '76.93,13.68 91.65,22.18 91.65,39.17 76.93,47.67 62.21,39.17 62.21,22.17'
  ];
  const HEAD = '82,170 141,66 259,66 318,170 259,274 141,274';

  const eyesOf = k => Array.isArray(STATES[k].e) ? STATES[k].e : [STATES[k].e, STATES[k].e];

  function eye(s, cx, P) {
    const cy = 162, dx = s.dx || 0, dy = s.dy || 0;
    if (s.t === 'arc') return `<path d="M${cx - 15} ${cy + 8} Q${cx} ${cy - 16} ${cx + 15} ${cy + 8}" fill="none" stroke="${P.eye}" stroke-width="8" stroke-linecap="round"/>`;
    const line = s.t === 'line', w = line ? 32 : s.w, h = line ? 5 : s.h;
    return `<rect x="${cx - w / 2 + dx}" y="${cy - h / 2 + dy + (line ? 8 : 0)}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="${P.eye}"/>`;
  }
  function mouth(key, P, attrs) {
    const [d, f] = MOUTH[key];
    return `<path ${attrs || ''} d="${d}" fill="${f ? P.eye : 'none'}" stroke="${P.eye}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  /* SVG completo del personaje. id evita choques de <defs> con varios R5 en la misma página. */
  const escText = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* A little sign on a stick, held up by the left hand (hand at 100,356 before it moves). Shown with bot.sign(true). */
  function signBoard(P, text) {
    return `<g class="r5-sign" transform="rotate(-5 100 70)">
<rect x="94" y="120" width="12" height="230" rx="5" fill="${P.tool}"/>
<rect x="-125" y="-20" width="450" height="150" rx="28" fill="${P.shellA}" stroke="${P.line}" stroke-width="8"/>
<text x="100" y="86" text-anchor="middle" font-family="Saira Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="92" fill="${P.line}">${escText(text)}</text>
</g>`;
  }

  function robot(P, id, k, sign) {
    k = k || 'listo';
    const [l, r] = eyesOf(k), hx = `r5hx${id}`, u = (n, t, f, s, w) =>
      `<use href="#${hx}" transform="${t}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}${n ? ` class="${n}"` : ''}/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="r5-svg r5-s-${k}" viewBox="0 0 400 480" width="400" height="480" preserveAspectRatio="xMidYMid meet" role="img" aria-label="R5, asistente de Systel">
<defs>
<radialGradient id="r5g${id}"><stop offset="0" stop-color="${P.glow}" stop-opacity="${P.glowA}"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="r5v${id}"><stop offset="0" stop-color="#22D3EE" stop-opacity=".22"/><stop offset="1" stop-color="#22D3EE" stop-opacity="0"/></radialGradient>
<radialGradient id="r5f${id}"><stop offset="0" stop-color="${P.floor}" stop-opacity="${P.floorA}"/><stop offset="1" stop-color="${P.floor}" stop-opacity="0"/></radialGradient>
<linearGradient id="r5s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.shellA}"/><stop offset="1" stop-color="${P.shellB}"/></linearGradient>
<linearGradient id="r5b${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.bodyA}"/><stop offset="1" stop-color="${P.bodyB}"/></linearGradient>
<clipPath id="r5c${id}"><rect x="116" y="118" width="168" height="108" rx="40"/></clipPath>
<polygon id="${hx}" points="0,-1 .866,-.5 .866,.5 0,1 -.866,.5 -.866,-.5"/>
</defs>
<ellipse cx="200" cy="220" rx="190" ry="190" fill="url(#r5g${id})"/>
<ellipse cx="200" cy="462" rx="110" ry="14" fill="url(#r5f${id})"/>
<g class="r5-float">
<g class="r5-body">
<polygon points="200,296 255,328 255,392 200,424 145,392 145,328" fill="url(#r5b${id})" stroke="${P.line}" stroke-width="3" stroke-linejoin="round"/>
<path d="M150 331 L200 302 L250 331" fill="none" stroke="${P.hi}" stroke-opacity="${P.hiA}" stroke-width="2" stroke-linecap="round"/>
<g transform="translate(173,333) scale(.45)" stroke="${P.line}" stroke-width="4" fill="none" stroke-linejoin="round">
${ISO.map(p => `<polygon points="${p}"/>`).join('')}
<polygon class="r5-core" points="60,43 74.72,51.5 74.72,68.5 60,77 45.28,68.5 45.28,51.5" fill="${P.eye}" stroke="none"/>
<circle cx="60" cy="60" r="4.2" fill="${P.socket}" stroke="none"/>
</g>
</g>
<g class="r5-hand r5-hand-l"><g>${sign ? signBoard(P, sign) : ''}${u('', 'translate(100,356) scale(24)', `url(#r5s${id})`, P.line, '.12')}${u('', 'translate(100,356) scale(9)', 'none', P.hi, '.18')}</g></g>
<g class="r5-hand r5-hand-r"><g>
<g class="r5-tool"><rect x="296" y="300" width="7" height="48" rx="2" fill="${P.tool}"/><path d="M296 300 L299.5 286 L303 300 Z" fill="${P.toolTip}"/><rect x="294" y="344" width="11" height="22" rx="3" fill="${P.line}"/></g>
${u('', 'translate(300,356) scale(24)', `url(#r5s${id})`, P.line, '.12')}${u('', 'translate(300,356) scale(9)', 'none', P.hi, '.18')}
</g></g>
<g class="r5-head">
<line x1="200" y1="66" x2="200" y2="36" stroke="${P.line}" stroke-width="4" stroke-linecap="round"/>
<g class="r5-ring" fill="none" stroke="${P.eye}" stroke-width="2"><circle cx="200" cy="28" r="14"/><circle cx="200" cy="28" r="14"/></g>
${u('r5-ant', 'translate(200,28) scale(12)', k === 'dormido' ? P.antOff : P.ant)}
${u('', 'translate(78,170) scale(18)', `url(#r5b${id})`, P.line, '.16')}${u('', 'translate(78,170) rotate(30) scale(7)', P.socket)}
${u('', 'translate(322,170) scale(18)', `url(#r5b${id})`, P.line, '.16')}${u('', 'translate(322,170) rotate(30) scale(7)', P.socket)}
<polygon points="${HEAD}" fill="url(#r5s${id})" stroke="${P.line}" stroke-width="5" stroke-linejoin="round"/>
<path d="M92 164 L145 74 L255 74" fill="none" stroke="${P.hi}" stroke-opacity="${P.hiA}" stroke-width="2.5" stroke-linecap="round"/>
<rect x="116" y="118" width="168" height="108" rx="40" fill="${P.visor}" stroke="${P.visorLine}" stroke-width="3"/>
<g clip-path="url(#r5c${id})">
<ellipse cx="200" cy="168" rx="70" ry="44" fill="url(#r5v${id})"/>
<g class="r5-scan"><rect x="116" y="122" width="168" height="4" fill="${P.eye}" opacity=".7"/></g>
<g class="r5-look"><g class="r5-blink"><g class="r5-eye-l">${eye(l, 165, P)}</g><g class="r5-eye-r">${eye(r, 235, P)}</g></g>
${mouth(STATES[k].m, P, 'class="r5-mouth"')}</g>
</g>
<path d="M130 128 Q150 122 170 122" fill="none" stroke="#E8F1FF" stroke-width="3" stroke-linecap="round" opacity=".18"/>
<g class="r5-zz" fill="${P.zz}" font-family="Saira Condensed, Arial Narrow, sans-serif" font-weight="700"><text x="292" y="96" font-size="28">z</text><text x="306" y="80" font-size="20">z</text></g>
</g>
</g>
</svg>`;
  }

  /* Cara sola (miniaturas, avatar del chat, foto de perfil). */
  function face(k, theme) {
    const P = THEMES[theme] || THEMES.dark, [l, r] = eyesOf(k || 'listo');
    return `<svg xmlns="http://www.w3.org/2000/svg" class="r5-face" viewBox="70 56 260 230" aria-hidden="true">
<polygon points="${HEAD}" fill="${P.shellB}" stroke="${P.line}" stroke-width="7" stroke-linejoin="round"/>
<rect x="116" y="118" width="168" height="108" rx="40" fill="${P.visor}"/>${eye(l, 165, P)}${eye(r, 235, P)}${mouth(STATES[k || 'listo'].m, P)}</svg>`;
  }

  let uid = 0;
  function mount(host, opts) {
    opts = opts || {};
    const id = ++uid;
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let theme = THEMES[opts.theme] ? opts.theme : 'light';
    let cur = STATES[opts.state] ? opts.state : 'listo';
    let svg, look, head, blink, mouthEl, P, typeT, talkT, idleT, blinkT, dead = false;

    host.classList.add('r5');
    host.dataset.r5Theme = theme;
    host.innerHTML = (opts.bubble ? '<div class="r5-bubble" aria-live="polite"></div>' : '') + '<div class="r5-fig"></div>';
    const bubble = host.querySelector('.r5-bubble'), fig = host.querySelector('.r5-fig');

    function render() {
      P = THEMES[theme];
      fig.innerHTML = robot(P, id, cur, opts.sign);
      svg = fig.firstElementChild;
      look = svg.querySelector('.r5-look'); head = svg.querySelector('.r5-head');
      blink = svg.querySelector('.r5-blink'); mouthEl = svg.querySelector('.r5-mouth');
      if (opts.poke !== false) svg.addEventListener('click', poke);
    }
    function setMouth(key) { const [d, f] = MOUTH[key]; mouthEl.setAttribute('d', d); mouthEl.setAttribute('fill', f ? P.eye : 'none'); }
    function set(k, text, after) {
      if (!STATES[k]) return;
      cur = k;
      const [l, r] = eyesOf(k);
      svg.querySelector('.r5-eye-l').innerHTML = eye(l, 165, P);
      svg.querySelector('.r5-eye-r').innerHTML = eye(r, 235, P);
      setMouth(STATES[k].m);
      svg.querySelector('.r5-ant').setAttribute('fill', k === 'dormido' ? P.antOff : P.ant);
      svg.setAttribute('class', 'r5-svg r5-s-' + k);
      if (opts.onState) opts.onState(k);
      if (text !== null) say(text === undefined ? STATES[k].say : text, after);
    }
    function stopTalk() { clearInterval(typeT); clearInterval(talkT); svg.classList.remove('r5-talk'); }
    function say(text, after) {
      stopTalk();
      if (text === '…') { if (bubble) bubble.innerHTML = '<span class="r5-dots"><span></span><span></span><span></span></span>'; return; }
      if (reduce) { if (bubble) bubble.textContent = text; if (after) after(); return; }
      let i = 0, open = false;
      if (bubble) bubble.textContent = '';
      svg.classList.add('r5-talk');
      talkT = setInterval(() => { open = !open; setMouth(open ? 'talk' : STATES[cur].m); }, 110);
      typeT = setInterval(() => {
        i++;
        if (bubble) bubble.textContent = text.slice(0, i);
        if (i >= text.length) { stopTalk(); setMouth(STATES[cur].m); if (after) after(); }
      }, 24);
    }
    const pokes = opts.pokes || ['¡Ey! Eso hace cosquillas en el chasis.', 'Recién compilado y listo para ayudarte.', 'Sigo aquí. ¿Platicamos tu proyecto?', 'Cuidado, que acabo de pulir el visor.'];
    let pk = 0;
    function poke() {
      const back = cur;
      set('feliz', pokes[pk++ % pokes.length], () => setTimeout(() => { if (!dead) set(back === 'feliz' ? 'listo' : back, null); }, 1400));
    }
    function aim(e) {
      if (cur === 'dormido' || cur === 'diagnostico' || !svg.getScreenCTM()) return;
      const p = new DOMPoint(200, 165).matrixTransform(svg.getScreenCTM());
      const nx = Math.max(-1, Math.min(1, (e.clientX - p.x) / 320)), ny = Math.max(-1, Math.min(1, (e.clientY - p.y) / 320));
      look.style.transform = `translate(${nx * 10}px,${ny * 7}px)`;
      if (cur !== 'confundido') head.style.transform = `rotate(${nx * 4}deg)`;
      clearTimeout(idleT);
      idleT = setTimeout(() => { look.style.transform = ''; head.style.transform = ''; }, 3500);
    }
    function blinkLoop() {
      blinkT = setTimeout(() => {
        if (dead) return;
        if (cur !== 'dormido' && !reduce) { blink.classList.add('r5-shut'); setTimeout(() => blink.classList.remove('r5-shut'), 120); }
        blinkLoop();
      }, 2200 + Math.random() * 2800);
    }

    render();
    if (opts.track !== false) addEventListener('pointermove', aim, { passive: true });
    blinkLoop();
    set(cur, opts.bubble ? undefined : null);

    return {
      el: host,
      set, say, poke,
      /* Raises (true) or lowers (false) the sign given as opts.sign. */
      sign(on) { host.classList.toggle('r5-hold', Boolean(on && opts.sign)); },
      /* Mouth moves (no text) while on: the chat types the reply itself. */
      talk(on) {
        stopTalk();
        if (!on || reduce) { setMouth(STATES[cur].m); return; }
        let open = false;
        svg.classList.add('r5-talk');
        talkT = setInterval(() => { open = !open; setMouth(open ? 'talk' : STATES[cur].m); }, 110);
      },
      get state() { return cur; },
      theme(t) {
        if (!THEMES[t] || t === theme) return;
        const talking = svg.classList.contains('r5-talk');
        theme = t; host.dataset.r5Theme = t; render(); set(cur, null);
        if (talking) svg.classList.add('r5-talk');
      },
      svgMarkup() { return robot(THEMES[theme], 'x', cur).replace(/ class="[^"]*"/g, ''); },
      destroy() { dead = true; stopTalk(); clearTimeout(idleT); clearTimeout(blinkT); removeEventListener('pointermove', aim); host.innerHTML = ''; host.classList.remove('r5'); }
    };
  }

  const R5 = { mount, face, STATES, THEMES, svg: (theme, k) => robot(THEMES[theme] || THEMES.dark, 'x', k).replace(/ class="[^"]*"/g, '') };
  if (typeof module === 'object' && module.exports) module.exports = R5; else root.R5 = R5;
})(typeof window !== 'undefined' ? window : globalThis);
