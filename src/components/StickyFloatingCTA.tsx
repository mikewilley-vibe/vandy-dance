'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function StickyFloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 animate-fade-in">
      <div className="relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-lg opacity-75"></div>
        
        {/* Button */}
        <Link
          href="/trial"
          className="relative block px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition transform hover:scale-105 text-center whitespace-nowrap"
        >
          Book Trial Class
        </Link>
      </div>
    </div>
  )
}
