import Link from 'next/link'
import { Check } from 'lucide-react'
import TrialBookingForm from '@/components/TrialBookingForm'

const steps = [
  {
    number: '1',
    title: 'Choose an age group',
    desc: 'Pick the range that fits the dancer so we can suggest the right class.',
  },
  {
    number: '2',
    title: 'Pick a style',
    desc: 'Ballet, jazz, hip hop, and more — or let us recommend a starting point.',
  },
  {
    number: '3',
    title: 'Confirm your spot',
    desc: 'Share contact details and we will follow up with class options.',
  },
] as const

const expectItems = [
  'Meet the instructor and classmates',
  'Learn foundational technique in your style',
  'Try class in a supportive studio environment',
  'Get clear info on enrollment options',
] as const

const bringItems = [
  'Comfortable athletic or dance clothes',
  'Dance shoes if you have them (we can advise)',
  'A water bottle',
  'Curiosity and an open mind',
] as const

function Checklist({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <div className="border border-navy/10 bg-white p-6">
      <h3 className="font-display text-xl font-medium text-navy">{label}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-muted">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-light text-blush">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function TrialPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            Free first class
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Book your free trial
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            No credit card. No long-term commitment. Just come dance with us in Greenwood.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#form" className="btn-on-dark">
              Start registration
            </a>
            <a href="tel:+13176812424" className="btn-on-dark-outline">
              Call (317) 681-2424
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-navy/10 bg-mist/40 py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.number} className="relative text-center md:text-left">
                {index < steps.length - 1 ? (
                  <span
                    className="pointer-events-none absolute left-[calc(50%+2.5rem)] top-7 hidden h-px w-[calc(100%-2.5rem)] bg-navy/15 md:block"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy font-display text-xl text-white md:mx-0">
                  <span className="sr-only">Step </span>
                  {step.number}
                </div>
                <h2 className="font-display text-xl font-medium text-navy">{step.title}</h2>
                <p className="prose-body mt-2 text-sm">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-8">
          <aside className="space-y-6 lg:pt-2">
            <div>
              <h2 className="display-title text-3xl">Come try a class</h2>
              <p className="prose-body mt-3">
                Your trial is complimentary. After class we will share scheduling options if you
                want to keep going — no pressure either way.
              </p>
            </div>

            <Checklist label="What to expect" items={expectItems} />
            <Checklist label="What to bring" items={bringItems} />

            <div className="border border-navy/10 bg-mist/50 p-6">
              <h3 className="font-semibold text-ink">Questions before you book?</h3>
              <p className="prose-body mt-2 text-sm">
                Call{' '}
                <a href="tel:+13176812424" className="font-semibold text-navy underline-offset-2 hover:underline">
                  (317) 681-2424
                </a>{' '}
                or{' '}
                <a
                  href="mailto:taylor@vandydancecompany.com"
                  className="font-semibold text-navy underline-offset-2 hover:underline"
                >
                  email us
                </a>
                . We typically respond within 2 hours during studio hours.
              </p>
              <p className="prose-body mt-4 text-sm">
                Prefer the full enrollment path?{' '}
                <Link href="/enroll" className="font-semibold text-navy underline-offset-2 hover:underline">
                  See how enrollment works
                </Link>
                .
              </p>
            </div>
          </aside>

          <div id="form" className="scroll-mt-24">
            <TrialBookingForm />
          </div>
        </div>
      </section>

      <section className="bg-navy py-14 text-white md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-medium">Ready when you are</h2>
          <p className="mt-3 text-white/75">
            Your first class is free. We will help you find the right fit.
          </p>
          <a href="#form" className="btn-on-dark mt-8">
            Back to registration
          </a>
        </div>
      </section>
    </div>
  )
}
