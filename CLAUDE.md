# CLAUDE.md

Systel's public website (brand "Systel", legal/schema name "Systel MTY", never "Systel MX"). Since 2026-12-09 it presents Systel mainly as a development and design studio (development, design, AI, AI videos, own products); phone repair stays at the end of the home page as a "Servicio extra". Separate from FixFlow; don't touch that repo from here.

## Commands

```bash
npm run dev        # Vite dev server on :5174, client-rendered (dev only)
npm run build      # tsc -b → vite build (client) → vite build --ssr src/prerender.tsx → scripts/prerender.mjs
npm run lint
npm run og         # redraw public/og-systel.png ("Desarrollo, diseño e IA · Monterrey"; satori + resvg, brand fonts from @fontsource); commit it
npm run fotos      # crop the photos and the coverage map (from Pictures/Systel, or SYSTEL_PICTURES) into public/img/*.webp (sharp, 640/1024 wide); commit them
npm run garantia   # rebuild tools/garantia/generador-garantia.html from template.html (fonts + logo inlined); commit it and copy it to Pictures\Systel\marca-2026\garantia
```

Run `npm run build && npm run lint` before calling a change done.

## Warranty generator (`tools/garantia/`)

A local, offline tool that is not part of the site build and is never published (customer data must stay on the owner's computer). The owner fills in a repair and downloads a branded PNG for WhatsApp (canvas, 1080 wide, at least 1350 tall, growing with the content), plus a copyable message. The warranty is 90 days from the repair date (`DAYS`). Its text covers the scope, duration, conditions and how to claim, as LFPC art. 78 asks. It names no address by the owner's decision (2026-11-03), although art. 78 also asks for a "domicilio para reclamaciones"; don't add one. Edit `template.html`, never the built file.

## How it works

- Stack: Vite 8, React 19, TypeScript strict, Tailwind v4, Saira Condensed / Manrope / JetBrains Mono (self-hosted latin subsets).
- Theme (owner, 2026-11-03): **all light, no black sections** (the owner tried dark blocks for Software e IA and the footer and rejected them). Sections alternate `bg-page` (white) / `bg-page-alt` (#F2F6FC) through `<Section tone>`. Components use only the semantic tokens in `src/index.css` `@theme` (page, page-alt, surface, line, ink, ink-strong, muted, accent, accent-hover, on-accent, danger); never hardcode a color per component. Contrast values are in the comment above `@theme`. **Cian (#22D3EE) is never text** (1.8:1 on white): icons, lines, borders and gradients only. Text, links and primary buttons use `accent` = cobalto darkened to #2659E6 (5.8:1 on white, 5.3:1 on page-alt).
- Logos: `systel-firma-claro.svg` in the header and footer, `systel-isotipo.svg` as the faint hero decoration (md+), next to `CodeScreen` (an editor card with real lines of `salesLink` in `src/lib/whatsapp.ts`; keep them in sync). `systel-firma.svg` (light wordmark) is only used by the dark OG image. `public/favicon.svg` is `systel-perfil.svg` (the monogram on a Void square) because the transparent monogram vanishes on light browser tabs.
- **The production build ships no JavaScript.** React only renders at build time: `scripts/prerender.mjs` writes each page's markup into `dist/*.html`, strips the module script and deletes `assets/*.js`. Anything interactive must work without JS (FAQ uses `<details>`). The dev server still renders on the client (`src/main.tsx`, `src/proyectos.tsx`, `src/privacy.tsx`).
- Three pages: `index.html`, `proyectos/index.html` and `aviso-de-privacidad/index.html` (Vite multi-page inputs; dev entries `src/main.tsx`, `src/proyectos.tsx`, `src/privacy.tsx`). The inner pages are written as `dist/proyectos.html` and `dist/aviso-de-privacidad.html` and served at `/proyectos` and `/aviso-de-privacidad` by `cleanUrls` in `vercel.json`. A new page needs `PageId`/`PAGES` in `src/site.ts`, the input and path check in `vite.config.ts`, a case in `src/prerender.tsx` and an entry in `scripts/prerender.mjs`.
- Home order (`src/pages/HomePage.tsx`), studio first: Hero; 01 Qué hacemos `#servicios`; 02 Productos `#productos` (FixFlow case with `ChatCase`, "La misma idea, para otros negocios" `#otros-negocios`: consultorios médicos first and widest (owner priority), then bienes raíces, talleres mecánicos and barberías last); 03 IA para tu negocio `#ia` (the old `#software` anchor sits just above it); 04 Videos con IA `#videos`; 05 Cómo trabajamos `#proceso`; `ProjectCta`. Then `RepairExtra` ("Servicio extra", after a cian–cobalto bar): 06 `#reparacion` (repair card), 07 `#como-funciona`, 08 `#zonas`, 09 `#garantia`, 10 `#hardware`, 11 `#preguntas`, `FinalCta`. Last, 12 Otros proyectos `#otros-proyectos` (El Magic and Bottom Force, one line each → `/proyectos`; owner, 2026-12-09). Keep those anchor ids: shared links use them. Studio texts are in `src/content/studio.ts` and `src/content/projects.ts`; repair texts stay in `src/content/home.ts`.
- `src/site.ts` is the single source of business facts and SEO (`SITE_URL`, hours, zones, socials, `PAGES` titles/descriptions, the JSON-LD, a `ProfessionalService` without address). It must stay import-free because `vite.config.ts` imports it to fill `<!--head-->` in each HTML and to emit `robots.txt` and `sitemap.xml`. When the own domain arrives, change `SITE_URL` there only.
- Photos (2026-11-04): AI-generated, illustrative only, never "antes y después", testimonials or "our work". `src/content/photos.ts` lists them (alt, sizes; `illustrative` = shows a result, so `PhotoFigure` adds "Imagen ilustrativa"); `scripts/make-photos.mjs` holds the crops. They sit in light sections inside a `line` border, never as a dark full-width block. They are repair photos, so they appear only in the repair block: Reparación: rota-nueva; Cómo funciona: puerta, ventosa, entrega; Zonas: zonas, the hexagon map cropped from the coverage story (its legend is HTML); Hardware: microscopio. The studio part has no photos (icons, `CodeScreen`, `ChatCase`, type); banco and laptop are unused since 2026-12-09.
- WhatsApp: every button uses `waHref(line)` from `src/lib/whatsapp.ts`. Repairs and hardware (`'reparacion'`, `'hardware'` → `waLink`) go to Systel's number, where R5 (FixFlow's repair bot) answers. Everything of the studio (header "Hablemos", floating button on phones, hero, services, products, AI, videos, project CTA, `/proyectos`) goes **only** to the sales line (`'ventas'`, `'ventas-ia'`, `'ventas-fixflow'`, `'ventas-videos'` → `salesLink()`, `SALES_WHATSAPP_NUMBER` in `src/site.ts`, a personal WhatsApp without regular calls; owner, 2026-11-30 and 2026-12-09). Never mix them: no repair button in the studio part, no sales button inside the repair block. The footer lists both, labelled "Proyectos" and "Reparaciones".
- Messenger (owner, 2026-12-09): a plain link to `MESSENGER_URL` (`m.me/systelmty`, no Meta widget or script), only as the second option of `ProjectCta` and in the footer; never in the repair block.
- `vercel.json`: strict CSP (`'self'` only; no third-party requests), security headers, immutable cache for `/assets/*`.

## Content rules (owner, 2026-11-03)

- Never say the technician takes the device away or mention any fee for returning it. The message is: the technician comes to your home or office, repairs in front of you, you pay at the end.
- The $300 review (trip included, credited to the repair) is for **phones only**; tablets and computers: "cotiza la revisión por WhatsApp".
- Payment: cash or bank transfer, never card. Warranty: 90 days on repair and parts (the legal minimum, LFPC art. 77; was 30 until 2026-11-03); excludes drops, moisture, devices opened by someone else and software; sent digitally by WhatsApp.
- Hardware line: custom desktop builds and parts; never promise home delivery or installation.
- FixFlow is presented as a project, in third person: a software for phone repair workshops and how the same idea applies to other businesses; never "nuestro", "propio" or "con el que atendemos a nuestros clientes" (owner, 2026-12-09). The site links it once, from the Productos button "Conoce FixFlow" (`FIXFLOW_URL` in `src/site.ts`, new tab; owner, 2026-11-30, was "Ve FixFlow, nuestro software para…"); no other links to it (`/proyectos` points back to `/#productos`).
- Other projects (owner, 2026-12-09) live on `/proyectos`, with one line each in the home's "Otros proyectos": El Magic (browser skating game set in Monterrey, v1.0; "Jugar El Magic" → `ELMAGIC_URL`, linked only from `/proyectos`) and Bottom Force (cloud soundboard for live shows, made for a client: never name the client or the show, no link until the owner adds a `BOTTOM_FORCE_URL`). No users, downloads, players or client figures.
- AI videos: no published examples yet (2026-12-09): offer the service, never say we already made one, no gallery and no embedded players (CSP). Next to it, "Quiero información" (sales WhatsApp, `'ventas-fixflow'`) and a hidden "Taller gratis de IA" that appears when `AI_WORKSHOP_URL` is set. `ChatCase` shows a real test chat with the assistant copied word for word from FixFlow's inbox (`src/content/chatCase.ts`): only cut messages (marked […]) and hide customer data, never reword, and keep calling it a test chat.
- No invented numbers, years, testimonials, reviews, client logos or software prices. Unknown data goes in as a visible `<Pending what="…" />`.
- No address anywhere (site, code, commits, README). The only person's name allowed is the owner's legal name, `OWNER_LEGAL_NAME` in `src/site.ts`, shown as the razón social in the footer, the privacy page and the JSON-LD `legalName` (owner, 2026-12-08: Meta's business verification requires it); no other names. The privacy page stays short: no data collected, contact by WhatsApp or Messenger (operated by Meta), full notice shared by WhatsApp before a visit, ARCO requests to the contact email. Update `PRIVACY_UPDATED` whenever it changes.
- Copy is Spanish (es-MX, "tú"); code and comments are English.

## Branches

`main` = production, `staging` = development. Commit to `staging`; merge to `main` only when the owner approves.
