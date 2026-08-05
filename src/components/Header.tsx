'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '/classes', label: 'Classes' },
  { href: '/instructors', label: 'Instructors' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-paper/90 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        style={{ height: '4.25rem' }}
      >
        <Link href="/" className="group flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <img
            src="/emblem.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 transition duration-300 group-hover:opacity-80"
          />
          <span className="font-display text-2xl font-medium tracking-tight text-navy">
            Vandy Dance
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/trial" className="btn-secondary !min-h-10 !px-4 !py-2 text-sm">
            Trial Class
          </Link>
          <Link href="/enroll" className="btn-primary !min-h-10 !px-4 !py-2 text-sm">
            Enroll
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 text-navy md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-navy/10 bg-paper md:hidden">
          <div className="space-y-1 px-4 py-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 text-base font-medium text-ink transition hover:text-navy"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 border-t border-navy/10 pt-4">
              <Link
                href="/trial"
                className="btn-secondary w-full"
                onClick={() => setMobileOpen(false)}
              >
                Trial Class
              </Link>
              <Link
                href="/enroll"
                className="btn-primary w-full"
                onClick={() => setMobileOpen(false)}
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
