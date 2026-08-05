import { instructors } from '@/data/studio'
import Link from 'next/link'

export default function InstructorsPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            The Fab Five
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Meet our instructors
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Educators who lead with craft, warmth, and a genuine love of student growth.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 md:grid-cols-2 animate-stagger">
            {instructors.map((instructor) => (
              <article key={instructor.id} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <h2 className="font-display text-3xl font-medium text-navy">{instructor.name}</h2>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-blush">
                    {instructor.title}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {instructor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="border border-navy/15 px-3 py-1 text-xs font-medium text-navy"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm font-medium text-muted">{instructor.experience}</p>
                  <p className="prose-body mt-4 text-sm leading-relaxed">{instructor.bio}</p>

                  <blockquote className="mt-6 border-l-2 border-blush pl-4 text-sm italic text-ink">
                    &ldquo;{instructor.philosophy}&rdquo;
                  </blockquote>

                  <div className="mt-8 flex gap-3">
                    <Link href="/trial" className="btn-secondary flex-1 !min-h-11 text-sm">
                      Book trial
                    </Link>
                    <Link href="/contact" className="btn-primary flex-1 !min-h-11 text-sm">
                      Ask a question
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium md:text-4xl">
            Find your perfect instructor
          </h2>
          <p className="mt-4 text-white/75">
            Start with a free trial and experience our teaching style firsthand.
          </p>
          <Link href="/trial" className="btn-on-dark mt-8">
            Book free trial
          </Link>
        </div>
      </section>
    </div>
  )
}
