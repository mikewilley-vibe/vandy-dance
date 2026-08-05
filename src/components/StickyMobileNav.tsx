import Link from 'next/link'

export default function StickyMobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-navy/10 bg-paper/95 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md gap-2 p-2.5">
        <Link
          href="/classes"
          className="flex-1 rounded-md py-3 text-center text-sm font-semibold text-muted transition hover:bg-mist hover:text-navy"
        >
          Schedule
        </Link>
        <Link
          href="/trial"
          className="flex-1 rounded-md border border-navy/20 py-3 text-center text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy/5"
        >
          Trial
        </Link>
        <Link
          href="/enroll"
          className="flex-1 rounded-md bg-navy py-3 text-center text-sm font-semibold text-white transition hover:bg-navy-soft"
        >
          Enroll
        </Link>
      </div>
    </div>
  )
}
