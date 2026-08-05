'use client'

import { studentSpotlights } from '@/data/studio'

export default function StudentSpotlights() {
  return (
    <section className="section-pad bg-mist/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Student journeys</p>
          <h2 className="display-title mt-3 text-3xl md:text-5xl">Growth you can feel on stage</h2>
          <p className="prose-body mt-4">
            A few of the dancers who found their footing — and then kept going.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 animate-stagger">
          {studentSpotlights.map((spotlight) => (
            <article
              key={spotlight.id}
              className="border border-navy/10 bg-white/70 p-8 md:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush">
                {spotlight.startedWith}
              </p>
              <h3 className="mt-3 font-display text-3xl font-medium text-navy">
                {spotlight.name}
              </h3>
              <p className="mt-4 text-sm font-semibold text-ink">{spotlight.achievement}</p>
              <p className="prose-body mt-4">{spotlight.story}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {spotlight.styles.map((style) => (
                  <span
                    key={style}
                    className="border border-navy/15 px-3 py-1 text-xs font-medium text-navy"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
