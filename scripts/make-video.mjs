// Dev only (`npm run video`): re-encodes the R5 story for the web and grabs its poster frame, into
// public/video. Needs ffmpeg on the PATH. Commit the output. The captions (r5-asistente.vtt) are
// written by hand from the approved script (marca-2026/anuncios/historia-r5/guion.md); keep them in sync.
// Source is relative to SYSTEL_PICTURES, or Pictures/Systel in the user's home folder.
import { spawnSync } from 'node:child_process'
import { mkdir, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const source = process.env.SYSTEL_PICTURES ?? path.join(homedir(), 'Pictures', 'Systel')
const input = path.join(source, 'marca-2026', 'anuncios', 'historia-r5', 'historia-r5-asistente.mp4')
const out = path.join(root, 'public', 'video')

function ffmpeg(args) {
  const run = spawnSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], { stdio: 'inherit' })
  if (run.status !== 0) throw new Error(`ffmpeg failed (${run.status ?? run.error})`)
}

await mkdir(out, { recursive: true })

// 9:16 at 720×1280 (the player is at most ~20rem wide), H.264 + AAC for every browser, moov atom first.
const video = path.join(out, 'r5-asistente.mp4')
ffmpeg([
  '-i', input,
  '-vf', 'scale=720:1280:flags=lanczos',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
  '-c:a', 'aac', '-b:a', '96k', '-ac', '1',
  '-movflags', '+faststart',
  video,
])

// Poster: the opening question with the "2:00 a. m." badge.
const poster = path.join(out, 'r5-asistente-poster.webp')
ffmpeg(['-ss', '4.5', '-i', input, '-frames:v', '1', '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libwebp', '-quality', '80', poster])

for (const file of [video, poster]) console.log(`${path.relative(root, file)}  ${Math.round((await stat(file)).size / 1024)} KB`)
