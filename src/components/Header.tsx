'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-primary">
          Vandy Dance
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link href="/" className="text-gray-700 hover:text-primary transition">
            Home
          </Link>
          <Link href="/classes" className="text-gray-700 hover:text-primary transition">
            Classes
          </Link>
          <Link href="/instructors" className="text-gray-700 hover:text-primary transition">
            Instructors
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-primary transition">
            About
          </Link>
          <Link href="/events" className="text-gray-700 hover:text-primary transition">
            Events
          </Link>
          <Link href="/faq" className="text-gray-700 hover:text-primary transition">
            FAQ
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-primary transition">
            Contact
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex gap-4">
          <Link
            href="/trial"
            className="px-6 py-2 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition font-semibold"
          >
            Trial Class
          </Link>
          <Link
            href="/enroll"
            className="px-6 py-2 rounded-lg bg-primary text-white hover:bg-secondary transition font-semibold"
          >
            Enroll Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/classes"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              Classes
            </Link>
            <Link
              href="/instructors"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              Instructors
            </Link>
            <Link
              href="/about"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <Link
              href="/events"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              Events
            </Link>
            <Link
              href="/faq"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-4 space-y-2 border-t">
              <Link
                href="/trial"
                className="block w-full text-center px-4 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition font-semibold"
                onClick={() => setMobileOpen(false)}
              >
                Trial Class
              </Link>
              <Link
                href="/enroll"
                className="block w-full text-center px-4 py-3 rounded-lg bg-primary text-white hover:bg-secondary transition font-semibold"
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
