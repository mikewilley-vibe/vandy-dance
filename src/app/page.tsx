import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { faqs } from '@/data/studio'
import ParentTestimonials from '@/components/ParentTestimonials'

const styles = [
  { name: 'Mommy & Me', desc: 'Ages 18mo–3 with a parent by their side' },
  { name: 'Ballet', desc: 'Classical technique, grace, and discipline' },
  { name: 'Jazz', desc: 'Upbeat energy and clean performance style' },
  { name: 'Hip Hop', desc: 'Groove, freestyle, and self-expression' },
  { name: 'Tap & Pom', desc: 'Rhythm, precision, and team spirit' },
  { name: 'Zumba', desc: 'A joyful fitness party for all ages' },
]

export default function Home() {
  return (
    <div>
      {/* Full-bleed photo hero — brand first */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-white md:min-h-[92vh]">
        <div className="absolute inset-0 animate-soft-reveal">
          <img
            src="/instructors/herofade.jpg"
            alt=""
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-32 lg:px-8">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Vandy Dance
            </p>
            <h1 className="mt-5 font-display text-2xl font-normal leading-snug text-white/95 sm:text-3xl md:text-4xl">
              Confidence grows here.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
              A neighborhood studio in Greenwood where dancers of every age train with care, craft, and joy.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/trial" className="btn-on-dark">
                Book a free trial
                <ArrowRight size={18} />
              </Link>
              <Link href="/classes" className="btn-on-dark-outline">
                View the schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why — one idea, calm list */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why families stay</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">
              Small studio. Real attention.
            </h2>
            <p className="prose-body mt-4 text-lg">
              Led by the Fab Five cousins, Vandy Dance is built around supportive teaching, personal growth, and a community that feels like home.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-10 md:grid-cols-3 animate-stagger">
            {[
              {
                title: 'Supportive coaching',
                desc: 'Every student is seen, challenged, and encouraged — not lost in a crowd.',
              },
              {
                title: 'Craft that lasts',
                desc: 'Technique, discipline, and artistry that carry far beyond the studio walls.',
              },
              {
                title: 'Room to belong',
                desc: 'From first steps to pre-professional work, there is a place for every dancer.',
              },
            ].map((item) => (
              <div key={item.title} className="text-center md:text-left">
                <div className="mx-auto mb-4 h-px w-10 bg-blush md:mx-0" />
                <h3 className="font-display text-2xl font-medium text-navy">{item.title}</h3>
                <p className="prose-body mt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere band with photograph */}
      <section className="relative overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[320px] md:min-h-[480px]">
            <img
              src="/hero.jpg"
              alt="Inside the Vandy Dance Company studio"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center bg-navy px-8 py-16 text-white sm:px-12 md:px-16 md:py-20">
            <div className="max-w-md animate-fade-in-up">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
                Downtown Greenwood
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight md:text-4xl">
                A studio with warmth in every class.
              </h2>
              <p className="mt-4 text-white/75 leading-relaxed">
                Ballet, jazz, hip hop, tap, pom, Zumba, and Mommy &amp; Me — taught with patience, professionalism, and family values.
              </p>
              <Link href="/about" className="btn-on-dark mt-8">
                Our story
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dance styles — typographic, no emoji cards */}
      <section className="section-pad bg-mist/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">What we teach</p>
              <h2 className="display-title mt-3 text-3xl md:text-5xl">Styles for every season of dancer</h2>
            </div>
            <Link href="/classes" className="btn-primary shrink-0">
              Explore all classes
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 divide-y divide-navy/10 border-y border-navy/10 animate-stagger">
            {styles.map((style) => (
              <div
                key={style.name}
                className="grid gap-2 py-6 transition md:grid-cols-[220px_1fr] md:items-baseline md:gap-10"
              >
                <h3 className="font-display text-2xl font-medium text-navy md:text-3xl">
                  {style.name}
                </h3>
                <p className="prose-body text-base md:text-lg">{style.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ParentTestimonials />

      {/* Soft CTA */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 20% 80%, #b8777a 0%, transparent 45%), radial-gradient(ellipse at 90% 10%, #2d4f6e 0%, transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            Start gently
          </p>
          <h2 className="mt-4 font-display text-3xl font-medium md:text-5xl">
            Your first class is on us.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">
            No credit card. No pressure. Just come dance and see if the room feels right.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/trial" className="btn-on-dark">
              Book free trial
            </Link>
            <Link href="/enroll" className="btn-on-dark-outline">
              Enroll now
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="eyebrow">Questions</p>
            <h2 className="display-title mt-3 text-3xl md:text-4xl">A few things parents ask first</h2>
          </div>
          <div className="mt-12 space-y-3">
            {faqs.slice(0, 3).map((faq) => (
              <details
                key={faq.id}
                className="group border border-navy/10 bg-white/60 open:bg-white"
              >
                <summary className="cursor-pointer list-none px-6 py-5 font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-blush transition group-open:rotate-45">+</span>
                  </div>
                </summary>
                <div className="border-t border-navy/10 px-6 py-5 prose-body">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="text-sm font-semibold text-navy underline-offset-4 hover:underline">
              View all FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
