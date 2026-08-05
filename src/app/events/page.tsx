'use client'

import Link from 'next/link'
import { events } from '@/data/studio'
import { Calendar, Clock, MapPin } from 'lucide-react'

export default function EventsPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            Calendar
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Events & performances
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Recitals, competitions, camps, and special moments on the Vandy calendar.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 animate-stagger">
            {events.map((event) => (
              <article
                key={event.id}
                className="flex flex-col border border-navy/10 bg-white"
              >
                <div className="border-b border-navy/10 px-6 py-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blush">
                    {event.type}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-medium text-navy">{event.name}</h3>

                  <div className="mt-5 space-y-3 text-sm text-muted">
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <p className="prose-body mt-5 flex-1 text-sm">{event.description}</p>

                  <div className="mt-6 border-t border-navy/10 pt-4 text-center">
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">Coming in</p>
                    <p className="mt-1 font-display text-3xl font-medium text-navy">
                      {event.daysUntil} days
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-medium md:text-4xl">Be part of what&apos;s next</h2>
          <p className="mt-4 text-white/75">
            Book a trial class and step into the Vandy Dance family.
          </p>
          <Link href="/trial" className="btn-on-dark mt-8">
            Book your trial
          </Link>
        </div>
      </section>
    </div>
  )
}
