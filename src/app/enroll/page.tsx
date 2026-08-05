import Link from 'next/link'
import PricingComparison from '@/components/PricingComparison'

export default function EnrollPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            Join us
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Enroll at Vandy Dance
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            A clear path into our community — from first trial to weekly classes.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="display-title text-center text-3xl md:text-4xl">How enrollment works</h2>

          <div className="mt-12 space-y-10 animate-stagger">
            {[
              {
                number: '1',
                title: 'Book a free trial class',
                desc: 'Experience our studio first — no commitment needed.',
                action: (
                  <Link href="/trial" className="font-semibold text-navy underline-offset-2 hover:underline">
                    Book your trial →
                  </Link>
                ),
              },
              {
                number: '2',
                title: 'Complete new student registration',
                desc: 'Fill out our online registration form with student and parent information.',
                action: (
                  <a
                    href="https://docs.google.com/forms/d/1BftQaoOODNiHNHWnAorxo_zfviupp-De_DnbfK6HNZc/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy underline-offset-2 hover:underline"
                  >
                    Complete registration form →
                  </a>
                ),
              },
              {
                number: '3',
                title: 'Sign student agreement',
                desc: 'Download and complete our student agreement and contract.',
                action: (
                  <a
                    href="https://img1.wsimg.com/blobby/go/e8faa77d-c64b-4979-879e-230911977fdc/downloads/66d102ba-a9b1-4556-b9fb-a08f1cb3a20b/Vandy%20Dance%20Company%20Student%20Agreement%20Contract.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy underline-offset-2 hover:underline"
                  >
                    Download agreement →
                  </a>
                ),
              },
              {
                number: '4',
                title: 'Start your classes',
                desc: 'Attend your chosen class times and settle into studio life.',
                action: <p className="font-semibold text-blush">See you in class!</p>,
              },
            ].map((step) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-navy md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="prose-body mt-2">{step.desc}</p>
                  <div className="mt-3">{step.action}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="border border-navy/10 bg-white p-8">
              <h3 className="font-display text-2xl font-medium text-navy">Monthly classes</h3>
              <p className="prose-body mt-2">Unlimited classes in one style</p>
              <p className="mt-6 font-display text-4xl font-medium text-ink">$69<span className="text-lg text-muted">/month</span></p>
              <p className="mt-1 text-sm text-muted">Auto-renews monthly</p>
              <Link href="/trial" className="btn-primary mt-6 w-full">
                Choose monthly
              </Link>
              <ul className="mt-6 space-y-2 text-sm text-muted">
                <li>✓ Unlimited classes</li>
                <li>✓ Flexible schedule</li>
                <li>✓ Cancel anytime</li>
              </ul>
            </div>

            <div className="border border-navy bg-navy p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blush-soft">
                Popular
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium">Class package</h3>
              <p className="mt-2 text-white/70">Save with a 10-class package</p>
              <p className="mt-6 font-display text-4xl font-medium">$119</p>
              <p className="mt-1 text-sm text-white/60">$11.90 per class</p>
              <Link href="/trial" className="btn-on-dark mt-6 w-full">
                Get 10-class package
              </Link>
              <ul className="mt-6 space-y-2 text-sm text-white/75">
                <li>✓ 10 classes to use</li>
                <li>✓ Valid for 3 months</li>
                <li>✓ 14% savings</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border border-navy/10 bg-mist/40 p-8">
            <h3 className="font-display text-2xl font-medium text-navy">Enrollment FAQs</h3>
            <div className="mt-6 space-y-3">
              {[
                {
                  q: 'Can I try a class before enrolling?',
                  a: 'Absolutely! Book a free trial class first. No obligation to enroll.',
                },
                {
                  q: 'What if I miss a class?',
                  a: 'Monthly plans carry over unused months. Class packages are valid for 3 months.',
                },
                {
                  q: 'Can I switch classes?',
                  a: 'Yes! You can attend any class in your subscription tier. Just let us know.',
                },
                {
                  q: 'Is there a contract?',
                  a: 'No long-term contracts. Monthly plans can be cancelled anytime.',
                },
                {
                  q: 'Are there discounts for siblings?',
                  a: 'Yes! Contact us about family discounts for multiple children.',
                },
              ].map((item) => (
                <details
                  key={item.q}
                  className="group border border-navy/10 bg-white open:bg-white"
                >
                  <summary className="cursor-pointer list-none px-5 py-4 font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                    <div className="flex items-center justify-between gap-4">
                      <span>{item.q}</span>
                      <span className="text-blush transition group-open:rotate-45">+</span>
                    </div>
                  </summary>
                  <div className="border-t border-navy/10 px-5 py-4 prose-body text-sm">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PricingComparison />

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-medium">Ready to join?</h2>
          <p className="mt-3 text-white/75">Pick your class and start dancing this week.</p>
          <Link href="/classes" className="btn-on-dark mt-8">
            View classes & enroll
          </Link>
        </div>
      </section>
    </div>
  )
}
