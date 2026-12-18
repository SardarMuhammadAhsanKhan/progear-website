'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Our Products', href: '/products' },
    { label: 'Production Process', href: '/production-process' },
    { label: 'Our Story', href: '/about' },
  ]

  return <header className="sticky top-0 z-50 border-b border-[#c8a96b]/20 bg-[#11110f]/95 backdrop-blur"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"><Link href="/" className="flex items-center gap-3"><Image src="/images/progear-logo.png" alt="Progear" width={105} height={48} className="h-10 w-auto" /><span className="hidden text-xl font-semibold tracking-[.2em] text-[#f4f0e8] sm:block">PROGEAR</span></Link><nav className="hidden items-center gap-9 md:flex">{links.map((link) => <Link key={link.href} href={link.href} className="nav-link text-sm text-[#b9b4aa] transition-colors hover:text-[#c8a96b]">{link.label}</Link>)}<Link href="/contact" className="button-gold px-5 py-2.5">Get in touch</Link></nav><button type="button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="text-[#f4f0e8] md:hidden">{open ? <X size={24} /> : <Menu size={24} />}</button></div>{open && <nav className="border-t border-[#c8a96b]/20 px-6 py-5 md:hidden">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-sm text-[#b9b4aa]">{link.label}</Link>)}<Link href="/contact" onClick={() => setOpen(false)} className="button-gold mt-3 inline-block">Get in touch</Link></nav>}</header>
}
