"use client"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/#plants", label: "The Plants" },
  { href: "/#causes", label: "The Causes" },
  { href: "/#about", label: "About" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(245,240,230,0.96)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(232,220,198,0.8)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1.5rem,4vw,3rem)', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <Image src="https://galaxy-prod.tlcdn.com/view/user_33Na1T8tOTtZus85Wbu8qJGv18V/5badde8d82034bbdb7548f6e7f584af5.png" alt="Rooted in Love" width={40} height={40} unoptimized style={{ borderRadius: '50%' }} />
          <span style={{ fontFamily: 'var(--font-dancing,cursive)', fontSize: '1.45rem', color: '#2c2418', lineHeight: 1 }}>Rooted in Love</span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="hidden md:flex">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{ fontFamily: 'var(--font-lato,sans-serif)', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: pathname === l.href ? '#c4714b' : 'rgba(44,36,24,0.55)', transition: 'color 0.2s', textDecoration: 'none' }}>
              {l.label}
            </Link>
          ))}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2c2418' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div style={{ background: '#f5f0e6', borderTop: '1px solid #e8dcc6', padding: '1.5rem clamp(1.5rem,4vw,3rem)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }} className="md:hidden">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--font-lato,sans-serif)', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#2c2418', textDecoration: 'none' }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
