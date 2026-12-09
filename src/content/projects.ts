// Our own products for /proyectos (owner, 2026-12-09). Describe only what the owner said: no users,
// downloads, players or clients. Bottom Force was made for a client: never name the client or the
// show, and no link (add BOTTOM_FORCE_URL to src/site.ts if the owner wants one later).

export type Project = {
  id: string
  name: string
  kind: string
  status: string
  text: string
  points: string[]
  /** One line for the "Otros proyectos" block on the home page. */
  short?: string
}

export const PROJECTS_INTRO =
  'Productos que diseñamos y desarrollamos en Systel. Algunos son nuestros y otros los hicimos para un cliente.'

export const FIXFLOW_PROJECT: Project = {
  id: 'fixflow',
  name: 'FixFlow',
  kind: 'Sistema para talleres de reparación',
  status: 'En uso',
  text: 'Bot de WhatsApp que cotiza y agenda, y seguimiento de cada reparación. Es el sistema con el que atendemos a nuestros propios clientes.',
  points: ['Cotiza por WhatsApp con los precios de tu catálogo', 'Agenda visitas dentro de tu horario', 'Seguimiento de cada reparación'],
}

export const OTHER_PROJECTS: Project[] = [
  {
    id: 'el-magic',
    name: 'El Magic',
    kind: 'Juego para el navegador',
    status: 'Versión 1.0 publicada',
    text: 'Juego de patinaje en línea ambientado en Monterrey. Se juega en el navegador y se instala como app en el celular.',
    points: ['Misiones', 'Tienda de equipo', 'Logos de grupos de patinaje de la ciudad'],
    short: 'Juego de patinaje en línea para el navegador, ambientado en Monterrey.',
  },
  {
    id: 'bottom-force',
    name: 'Bottom Force',
    kind: 'Botonera en la nube para shows en vivo',
    status: 'Hecha para un cliente',
    text: 'El operador sube sus audios, los acomoda en botones grandes y los dispara al instante desde el celular o la PC. Es una app privada con inicio de sesión.',
    points: ['Audios en botones grandes', 'Funciona en celular y PC', 'Juegos en vivo (encuestas y retos) con pantalla de salida'],
    short: 'Botonera en la nube para shows en vivo: audios al instante desde el celular o la PC.',
  },
]
