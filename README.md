# systel-web

Sitio de **Systel** (Systel MTY): estudio de desarrollo, diseño e IA en Monterrey (sitios, sistemas y apps a la medida, bots de WhatsApp con IA, videos con IA y productos propios como FixFlow). La reparación de celulares a domicilio es un servicio extra con su propia página, `/reparacion`.

Es un sitio estático: la página principal, `/reparacion`, `/proyectos` y el aviso de privacidad. No tiene backend, formularios, cookies ni analytics. El contacto va por WhatsApp (wa.me: línea de ventas para proyectos, número de Systel para reparaciones) y Messenger (m.me).

## Comandos

```bash
npm install
npm run dev        # http://localhost:5174 (render en el navegador, solo para desarrollo)
npm run build      # tsc + vite build + prerender → dist/ (HTML estático, sin JavaScript)
npm run lint
npm run og         # regenera public/og-systel.png; súbelo al repo
```

## Ramas

- `main`: producción. Vercel la publica en la URL de producción.
- `staging`: desarrollo. Todos los commits van aquí; cada push crea un preview en Vercel.

## Dónde cambiar las cosas

- Datos del negocio, URL del sitio, horario, zonas, redes y SEO: `src/site.ts`.
- Mensajes prellenados de WhatsApp: `src/lib/whatsapp.ts`.
- Textos: `src/content/studio.ts` (estudio), `src/content/projects.ts` (`/proyectos`), `src/content/home.ts` (`/reparacion`) y `src/content/privacy.ts`.
