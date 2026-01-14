import Link from 'next/link'

export default function StickyMobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-200 z-40">
      <div className="flex gap-2 p-2 max-w-md mx-auto">
        <Link
          href="/classes"
          className="flex-1 text-center px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition font-semibold text-sm"
        >
          Schedule
        </Link>
        <Link
          href="/trial"
          className="flex-1 text-center px-3 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition font-semibold text-sm"
        >
          Trial
        </Link>
        <Link
          href="/enroll"
          className="flex-1 text-center px-3 py-3 rounded-lg bg-primary text-white hover:bg-secondary transition font-semibold text-sm"
        >
          Enroll
        </Link>
      </div>
    </div>
  )
}
