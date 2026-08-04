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
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-primary">{label}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-gray-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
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
      <section className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, white 0, transparent 35%), radial-gradient(circle at 80% 0%, white 0, transparent 28%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              Free first class
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Book your free trial class
            </h1>
            <p className="mt-4 text-lg text-white/90 md:text-xl">
              No credit card. No long-term commitment. Just come dance with us in Greenwood.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#form"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-primary transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Start registration
              </a>
              <a
                href="tel:+13176812424"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Call (317) 681-2424
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-slate-50 py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <li key={step.number} className="relative text-center md:text-left">
                {index < steps.length - 1 ? (
                  <span
                    className="pointer-events-none absolute left-[calc(50%+2.5rem)] top-8 hidden h-px w-[calc(100%-2.5rem)] bg-primary/20 md:block"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-white md:mx-0">
                  <span className="sr-only">Step </span>
                  {step.number}
                </div>
                <h2 className="text-lg font-bold text-gray-900">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-8">
          <aside className="space-y-6 lg:pt-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Come try a class</h2>
              <p className="mt-3 text-gray-600">
                Your trial is complimentary. After class we will share scheduling options if you want
                to keep going — no pressure either way.
              </p>
            </div>

            <Checklist label="What to expect" items={expectItems} />
            <Checklist label="What to bring" items={bringItems} />

            <div className="rounded-xl border border-gray-200 bg-slate-50 p-6">
              <h3 className="font-bold text-gray-900">Questions before you book?</h3>
              <p className="mt-2 text-sm text-gray-600">
                Call{' '}
                <a
                  href="tel:+13176812424"
                  className="font-bold text-primary underline-offset-2 hover:underline"
                >
                  (317) 681-2424
                </a>{' '}
                or{' '}
                <a
                  href="mailto:taylor@vandydancecompany.com"
                  className="font-bold text-primary underline-offset-2 hover:underline"
                >
                  email us
                </a>
                . We typically respond within 2 hours during studio hours.
              </p>
              <p className="mt-4 text-sm text-gray-600">
                Prefer the full enrollment path?{" "}
                <Link href="/enroll" className="font-bold text-primary underline-offset-2 hover:underline">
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

      <section className="bg-gradient-to-r from-primary to-secondary py-14 text-white md:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Ready when you are</h2>
          <p className="mt-3 text-lg text-white/90">
            Your first class is free. We will help you find the right fit.
          </p>
          <a
            href="#form"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-8 py-3 text-lg font-bold text-primary transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Back to registration
          </a>
        </div>
      </section>
    </div>
  )
}
