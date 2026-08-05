import { faqs } from '@/data/studio'
import Link from 'next/link'

export default function FAQPage() {
  const categories = [
    {
      title: 'Getting started',
      questions: faqs.slice(0, 3),
    },
    {
      title: 'Classes & schedule',
      questions: [
        {
          id: 100,
          question: 'How often should my child attend?',
          answer:
            "Once a week is a great starting point. Many students progress to twice weekly as they advance. It's totally flexible based on your schedule and goals.",
        },
        {
          id: 101,
          question: 'Are classes year-round?',
          answer:
            'Yes! We offer classes year-round with minor breaks during holidays. Summer camps and special workshops are also available.',
        },
      ],
    },
    {
      title: 'Billing & enrollment',
      questions: [
        {
          id: 102,
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, debit cards, and ACH bank transfers. Online billing is coming soon!',
        },
        {
          id: 103,
          question: 'When is payment due?',
          answer:
            'Monthly payments are due on the 1st of each month. Class packages are paid upfront.',
        },
      ],
    },
  ]

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">FAQ</p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Questions, answered
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Common notes about classes, enrollment, and life at the studio.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {categories.map((category) => (
            <div key={category.title} className="mb-14">
              <h2 className="font-display text-2xl font-medium text-navy md:text-3xl">
                {category.title}
              </h2>
              <div className="mt-6 space-y-3">
                {category.questions.map((faq) => (
                  <details
                    key={faq.id}
                    className="group border border-navy/10 bg-white/70 open:bg-white"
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
            </div>
          ))}

          <div className="border border-navy/10 bg-mist/50 p-8 md:p-10">
            <h2 className="font-display text-2xl font-medium text-navy md:text-3xl">
              Still have questions?
            </h2>
            <p className="prose-body mt-3">
              We’re happy to help — reach out by phone or email anytime during studio hours.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <a
                href="tel:+13176812424"
                className="border border-navy/15 bg-white p-5 transition hover:border-navy/35"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Call</p>
                <p className="mt-2 font-display text-2xl text-navy">(317) 681-2424</p>
              </a>
              <Link
                href="/contact"
                className="border border-navy/15 bg-white p-5 transition hover:border-navy/35"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Email</p>
                <p className="mt-2 font-display text-xl text-navy break-all">
                  taylor@vandydancecompany.com
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-mist/40 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="display-title text-3xl">Ready to start?</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/trial" className="btn-primary">Book free trial</Link>
            <Link href="/classes" className="btn-secondary">View classes</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
