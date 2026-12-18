'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'Combat Sports', href: '#combat' },
    { label: 'Protective Gear', href: '#protective' },
    { label: 'Fitness', href: '#fitness' },
    { label: 'Apparel', href: '#apparel' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-yellow-600/30">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/progear-logo.png"
            alt="Progear Logo"
            width={140}
            height={60}
            className="h-14 w-auto group-hover:opacity-80 transition-opacity"
          />
          <span className="text-2xl font-black text-yellow-500 hidden sm:block tracking-wider">PROGEAR</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-yellow-500 transition-colors duration-200 border-b-2 border-transparent hover:border-yellow-500"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-black bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-yellow-600/20 rounded-lg transition-colors"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-yellow-500" />
          ) : (
            <Menu className="w-6 h-6 text-yellow-500" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-yellow-600/30 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-medium text-white/80 hover:text-yellow-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="block w-full mt-4 px-4 py-2 text-sm font-medium text-black bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors text-center"
            onClick={() => setIsOpen(false)}
          >
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  )
}
