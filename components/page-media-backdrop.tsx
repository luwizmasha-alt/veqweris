'use client'

import { usePathname } from 'next/navigation'

const backgrounds = [
  '/media/about/robotics-mechatronics.jpeg',
  '/media/about/digital-transformation.jpeg',
  '/media/about/cofounder-ceo.jpeg',
  '/media/about/brand-technology.jpeg',
  '/media/about/technology-variant-1.jpeg',
  '/media/about/technology-variant-2.jpeg',
  '/media/about/team-variant-1.jpeg',
  '/media/about/team-variant-2.jpeg',
  '/media/about/team-variant-3.jpeg',
  '/media/about/brand-variant-1.jpeg',
]

export function PageMediaBackdrop() {
  const pathname = usePathname()

  if (!pathname || pathname === '/') return null

  const isGamingPage = pathname === '/gaming' || pathname.startsWith('/gaming/')
  const isMusicPage = pathname === '/music' || pathname.startsWith('/music/')
  const background = isGamingPage
    ? '/media/gaming/veqweris-gaming.png'
    : isMusicPage
      ? '/media/music/veqweris-music.png'
      : backgrounds[[...pathname].reduce((total, character) => total + character.charCodeAt(0), 0) % backgrounds.length]

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <img
        src={background}
        alt=""
        className="h-full w-full object-cover object-center opacity-25 saturate-[0.8]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.64)_0%,rgba(5,8,22,0.58)_55%,rgba(5,8,22,0.78)_100%)]" />
    </div>
  )
}
