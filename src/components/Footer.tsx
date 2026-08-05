import Link from 'next/link'
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-3">
              <img
                src="/emblem.svg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 brightness-0 invert opacity-90"
              />
              <span className="font-display text-2xl font-medium tracking-tight">
                Vandy Dance
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              A welcoming Greenwood studio where dancers of every age grow confidence, craft, and community.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-blush-soft">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li><Link href="/classes" className="transition hover:text-white">Classes</Link></li>
              <li><Link href="/instructors" className="transition hover:text-white">Instructors</Link></li>
              <li><Link href="/about" className="transition hover:text-white">About</Link></li>
              <li><Link href="/events" className="transition hover:text-white">Events</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-blush-soft">
              Visit
            </h4>
            <div className="space-y-4 text-sm text-white/65">
              <div className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-blush" />
                <a href="tel:+13176812424" className="transition hover:text-white">
                  (317) 681-2424
                </a>
              </div>
              <div className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-blush" />
                <a
                  href="mailto:taylor@vandydancecompany.com"
                  className="break-all transition hover:text-white"
                >
                  Taylor@VandyDanceCompany.com
                </a>
              </div>
              <div className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blush" />
                <span>249 N Madison Ave, Greenwood, IN 46142</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-blush-soft">
              Follow
            </h4>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/vandydancecompany"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white/80 transition hover:border-blush hover:text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com/vandydancecompany"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white/80 transition hover:border-blush hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
            <div className="mt-6">
              <Link href="/trial" className="btn-on-dark !min-h-10 text-sm">
                Book a free trial
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Vandy Dance Company. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
