'use client'

import Link from 'next/link'
import { Check, X } from 'lucide-react'

export default function PricingComparison() {
  const comparison = [
    { feature: 'Unlimited Classes', monthly: true, package10: false, trial: false },
    { feature: 'Flexible Cancellation', monthly: true, package10: true, trial: false },
    { feature: 'Per-class Price', monthly: '$~16/class', package10: '$11.90/class', trial: 'FREE' },
    { feature: 'Commitment', monthly: 'Month-to-month', package10: '3 months', trial: 'None' },
    { feature: 'Best For', monthly: 'Regular dancers', package10: 'Focused seasons', trial: 'New students' },
    { feature: 'Money-back Guarantee', monthly: true, package10: false, trial: false },
  ]

  const plans = [
    {
      name: 'Trial Class',
      price: 'Free',
      description: 'Feel the room before you commit.',
      href: '/trial',
      cta: 'Book trial',
      featured: false,
    },
    {
      name: 'Class Package',
      price: '$119',
      period: '10 classes',
      description: 'Ideal when you want flexibility.',
      href: '/enroll',
      cta: 'Get package',
      featured: true,
    },
    {
      name: 'Monthly Unlimited',
      price: '$69',
      period: '/month',
      description: 'Best rhythm for regular dancers.',
      href: '/enroll',
      cta: 'Start monthly',
      featured: false,
    },
  ]

  return (
    <>
      <section className="section-pad bg-mist/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Pricing</p>
            <h2 className="display-title mt-3 text-3xl md:text-5xl">Choose a pace that fits</h2>
            <p className="prose-body mt-4">
              Every option includes caring instructors and a welcoming studio community.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3 animate-stagger">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col border p-8 ${
                  plan.featured
                    ? 'border-navy bg-navy text-white'
                    : 'border-navy/10 bg-white text-ink'
                }`}
              >
                {plan.featured && (
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-blush-soft">
                    Most loved
                  </p>
                )}
                <h3 className={`font-display text-2xl font-medium ${plan.featured ? 'text-white' : 'text-navy'}`}>
                  {plan.name}
                </h3>
                <p className={`mt-2 text-sm ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
                  {plan.description}
                </p>
                <div className="mt-8">
                  <p className="font-display text-4xl font-medium">{plan.price}</p>
                  {plan.period && (
                    <p className={`mt-1 text-sm ${plan.featured ? 'text-white/60' : 'text-muted'}`}>
                      {plan.period}
                    </p>
                  )}
                </div>
                <Link
                  href={plan.href}
                  className={`mt-8 text-center ${plan.featured ? 'btn-on-dark' : 'btn-primary'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h3 className="display-title text-center text-3xl md:text-4xl">Side-by-side</h3>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-navy/15">
                  <th className="py-4 pr-6 text-left text-sm font-semibold text-ink">Feature</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-ink">Trial</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-ink">10-Class</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-ink">Monthly</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b border-navy/10">
                    <td className="py-4 pr-6 text-sm font-medium text-ink">{row.feature}</td>
                    {[row.trial, row.package10, row.monthly].map((value, idx) => (
                      <td key={idx} className="px-4 py-4 text-center text-sm">
                        {typeof value === 'boolean' ? (
                          value ? (
                            <Check className="mx-auto h-5 w-5 text-navy" />
                          ) : (
                            <X className="mx-auto h-5 w-5 text-navy/20" />
                          )
                        ) : (
                          <span className="font-medium text-muted">{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 grid gap-8 border border-navy/10 bg-white/60 p-8 md:grid-cols-2 md:p-10">
            <div>
              <p className="font-semibold text-navy">Can I switch plans?</p>
              <p className="prose-body mt-2">
                Yes — upgrade or change anytime. We’ll help you prorate fairly.
              </p>
            </div>
            <div>
              <p className="font-semibold text-navy">Sibling discounts?</p>
              <p className="prose-body mt-2">
                Call (317) 681-2424 for family pricing when more than one dancer enrolls.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
