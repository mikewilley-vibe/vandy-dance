'use client'

import { parentTestimonials } from '@/data/studio'

export default function ParentTestimonials() {
  return (
    <section className="section-pad bg-paper">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">From our families</p>
          <h2 className="display-title mt-3 text-3xl md:text-5xl">Words from parents who trust the room</h2>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 animate-stagger">
          {parentTestimonials.map((testimonial) => (
            <blockquote key={testimonial.id} className="relative">
              <div className="mb-5 font-display text-5xl leading-none text-blush/50">&ldquo;</div>
              <p className="text-lg leading-relaxed text-ink">
                {testimonial.quote}
              </p>
              <footer className="mt-6 text-sm font-semibold tracking-wide text-navy">
                {testimonial.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
