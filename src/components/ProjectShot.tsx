import type { Project } from '@/content/projects'

/** A project's real screenshot (public/img/proyectos), light frame, lazy. Renders nothing without one. */
export function ProjectShot({ image, sizes, className = '' }: { image: Project['image']; sizes: string; className?: string }) {
  if (!image) return null
  const base = `/img/proyectos/${image.name}`
  return (
    <img
      src={`${base}-1024.webp`}
      srcSet={`${base}-640.webp 640w, ${base}-1024.webp 1024w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full border border-line bg-page-alt ${className}`}
    />
  )
}
