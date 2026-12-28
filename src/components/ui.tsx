import { useRef, type CSSProperties, type ReactNode } from 'react'

export function Photo({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
}) {
  return (
    <div className={`photo ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  )
}

export function SectionHead({
  label,
  title,
  text,
  className = '',
}: {
  label: string
  title: ReactNode
  text?: string
  className?: string
}) {
  return (
    <div className={`section-head reveal ${className}`}>
      <span className="label">{label}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function Tilt({
  children,
  className = '',
  max = 8,
  style,
}: {
  children: ReactNode
  className?: string
  max?: number
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--ry', `${x * max}deg`)
    el.style.setProperty('--rx', `${-y * max}deg`)
  }

  function handleLeave() {
    ref.current?.style.setProperty('--ry', '0deg')
    ref.current?.style.setProperty('--rx', '0deg')
  }

  return (
    <div ref={ref} className={`tilt ${className}`} style={style} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </div>
  )
}

export const stagger = (i: number) => ({ '--i': i }) as CSSProperties
