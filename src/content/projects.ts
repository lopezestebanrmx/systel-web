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
  /**
   * A real screenshot (owner, 2026-12-11, phase 2 "portafolio visual"), in public/img/proyectos as
   * `<name>-640.webp` and `<name>-1024.webp`. Sources in Pictures/Systel/marca-2026/portafolio.
   * Never one that shows a client's name, the show's name or private data.
   */
  image?: { name: string; alt: string; width: number; height: number }
}

export const PROJECTS_INTRO =
  'Productos que diseñamos y desarrollamos en Systel.'

export const FIXFLOW_PROJECT: Project = {
  id: 'fixflow',
  name: 'FixFlow',
  kind: 'Software para talleres de reparación',
  status: 'En uso',
  text: 'Software para talleres de reparación de celulares: un chatbot de WhatsApp que cotiza y agenda, y el seguimiento de cada reparación. La misma idea se adapta a consultorios médicos, bienes raíces, talleres mecánicos o barberías.',
  points: ['Cotiza por WhatsApp con los precios del catálogo del taller', 'Agenda visitas dentro del horario del taller', 'Seguimiento de cada reparación'],
  image: { name: 'fixflow', alt: 'Página de inicio de FixFlow con un chat de ejemplo del asistente', width: 1024, height: 640 },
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
    image: { name: 'el-magic', alt: 'Escena de El Magic: un patinador baja por una avenida con semáforos', width: 1024, height: 585 },
  },
  {
    id: 'bottom-force',
    name: 'Bottom Force',
    kind: 'Botonera en la nube para shows en vivo',
    status: 'Hecha para un cliente',
    text: 'El operador sube sus audios, los acomoda en botones grandes y los dispara al instante desde el celular o la PC. Es una app privada con inicio de sesión.',
    points: ['Audios en botones grandes', 'Funciona en celular y PC', 'Juegos en vivo (encuestas y retos) con pantalla de salida'],
    short: 'Botonera en la nube para shows en vivo: audios al instante desde el celular o la PC.',
    // Modo Show of a generic board ("Efectos de show"): no client or show names on screen (2026-12-11).
    image: { name: 'bottom-force', alt: 'Modo Show de Bottom Force: dos platos, volumen general y botones de efectos como aplausos y risas', width: 1024, height: 639 },
  },
]
