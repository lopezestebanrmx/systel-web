import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CHAT_URL, OG_IMAGE, PAGES, SITE_URL, localBusinessJsonLd, type PageId } from './src/site.ts'

/** Pages that load the chat (never /reparacion, which stays with WhatsApp and R5, nor the privacy page). */
const CHAT_PAGES: PageId[] = ['home', 'projects']

/** Build only (dev may point CHAT_URL at a local bot): the site's CSP must let the chat reach CHAT_URL. */
function checkChatCsp() {
  if (!CHAT_URL) return
  const vercel = readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')
  const connect = /connect-src ([^;"]*)/.exec(vercel)?.[1] ?? ''
  if (!connect.split(' ').includes(new URL(CHAT_URL).origin)) {
    throw new Error(`CHAT_URL is set: add ${new URL(CHAT_URL).origin} to connect-src in vercel.json`)
  }
}

/**
 * The chat's bot URL: CHAT_URL in production. In dev only, CHAT_DEV_URL (for example http://localhost:8787,
 * the local bot of the asistente repo) previews the chat while CHAT_URL is still null.
 */
let chatUrl: string | null = CHAT_URL

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function headFor(page: PageId): string {
  const { path, title, description } = PAGES[page]
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const tags = [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:site_name" content="Systel" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Systel: desarrollo, diseño e IA en Monterrey" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  if (page === 'home') {
    // "<" is escaped so the JSON can never close the script tag.
    const json = JSON.stringify(localBusinessJsonLd()).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  if (chatUrl && CHAT_PAGES.includes(page)) {
    tags.push(`<script src="/recepcion.js" data-endpoint="${escapeAttr(new URL(chatUrl).origin)}" defer></script>`)
  }
  return tags.join('\n    ')
}

/** Fills <!--head--> per page and emits robots.txt + sitemap.xml from src/site.ts. */
function siteMeta(): Plugin {
  return {
      name: 'systel-site-meta',
      transformIndexHtml(html, ctx) {
        const entry = Object.entries(PAGES).find(([, { path }]) => path !== '/' && ctx.path.startsWith(path))
        const page = (entry?.[0] ?? 'home') as PageId
        return html.replace('<!--head-->', headFor(page))
      },
      configureServer(server) {
        // The production URL has no trailing slash (vercel.json cleanUrls).
        server.middlewares.use((req, _res, next) => {
          if (Object.values(PAGES).some(({ path }) => path !== '/' && req.url === path)) req.url = `${req.url}/`
          next()
        })
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        })
        const urls = Object.values(PAGES)
          .map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
          .join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      },
    }
  }

  export default defineConfig(({ command, isSsrBuild }) => {
    if (command === 'build') checkChatCsp()
    else chatUrl = CHAT_URL ?? process.env.CHAT_DEV_URL ?? null
    return {
    plugins: [react(), tailwindcss(), siteMeta()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: { port: 5174, strictPort: true },
    build: isSsrBuild
      ? { emptyOutDir: true }
      : {
          // One stylesheet for every page, named after the site rather than a component.
          cssCodeSplit: false,
          rollupOptions: {
            input: {
              home: fileURLToPath(new URL('./index.html', import.meta.url)),
              privacy: fileURLToPath(new URL('./aviso-de-privacidad/index.html', import.meta.url)),
              projects: fileURLToPath(new URL('./proyectos/index.html', import.meta.url)),
              repair: fileURLToPath(new URL('./reparacion/index.html', import.meta.url)),
            },
          },
        },
  }
})
