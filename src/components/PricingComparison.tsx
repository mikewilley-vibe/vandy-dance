'use client'

import Link from 'next/link'
import { Check, X } from 'lucide-react'

export default function PricingComparison() {
  const comparison = [
    { feature: 'Unlimited Classes', monthly: true, package10: false, trial: false },
    { feature: 'Flexible Cancellation', monthly: true, package10: true, trial: false },
    { feature: 'Per-class Price', monthly: '$~16/class', package10: '$11.90/class', trial: 'FREE' },
    { feature: 'Commitment', monthly: 'Month-to-month', package10: '3 months', trial: 'None' },
    { feature: 'Best For', monthly: 'Regular dancers', package10: 'Commitment lovers', trial: 'New students' },
    { feature: 'Money-back Guarantee', monthly: true, package10: false, trial: false },
  ]

  const plans = [
    { name: 'Trial Class', price: 'FREE', description: 'Perfect for first-time visitors', color: 'from-gray-100 to-gray-50', textColor: 'text-gray-700', buttonColor: 'bg-gray-600 hover:bg-gray-700' },
    { name: 'Class Package', price: '$119', period: '10 classes', description: 'Great for trying multiple classes', color: 'from-[#1e4fa3] to-[#2563eb]', textColor: 'text-white', buttonColor: 'bg-white text-[#1e4fa3] hover:bg-gray-100', highlighted: true },
    { name: 'Monthly Unlimited', price: '$69', period: '/month', description: 'Best value for committed dancers', color: 'from-[#2563eb] to-[#1e4fa3]', textColor: 'text-white', buttonColor: 'bg-white text-[#1e4fa3] hover:bg-gray-100' },
  ]

  return (
    <>
      {/* Pricing Cards */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">Choose Your Plan</h2>
            <p className="text-lg text-gray-600">All plans include access to our community and supportive instructors</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in-up ${plan.highlighted ? 'md:scale-105 relative z-10' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Background */}
                <div className={`bg-gradient-to-br ${plan.color} p-8 relative overflow-hidden`}>
                  {/* Decorative circles */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>

                  {plan.highlighted && (
                    <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-2 font-bold text-sm rounded-bl-lg">
                      Most Popular
                    </div>
                  )}

                  <div className="relative z-10">
                    <h3 className={`text-2xl font-bold ${plan.textColor} mb-2`}>{plan.name}</h3>
                    <p className={`text-sm opacity-90 ${plan.textColor} mb-6`}>{plan.description}</p>

                    <div className="mb-8">
                      <div className={`text-4xl font-bold ${plan.textColor}`}>{plan.price}</div>
                      {plan.period && <div className={`text-sm opacity-80 ${plan.textColor}`}>{plan.period}</div>}
                    </div>

                    <Link
                      href="/trial"
                      className={`block w-full py-3 rounded-lg font-semibold text-center transition-colors duration-200 ${plan.buttonColor}`}
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Detailed Comparison</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Feature</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Trial Class</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">10-Class Package</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Monthly Unlimited</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-900">{row.feature}</td>
                    <td className="py-4 px-6 text-center">
                      {typeof row.trial === 'boolean' ? (
                        row.trial ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-gray-700 font-medium">{row.trial}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof row.package10 === 'boolean' ? (
                        row.package10 ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-gray-700 font-medium">{row.package10}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof row.monthly === 'boolean' ? (
                        row.monthly ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-gray-700 font-medium">{row.monthly}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FAQ section */}
          <div className="mt-16 bg-blue-50 rounded-xl p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6">Questions about pricing?</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-semibold text-gray-900 mb-2">Can I switch plans?</p>
                <p className="text-gray-700">Yes! You can upgrade or downgrade your plan at any time. We'll prorate the cost based on your current plan.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-2">Do I need multiple styles?</p>
                <p className="text-gray-700">Each plan is for one style. For multiple styles, you can purchase multiple plans or contact us for a discounted combo.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-2">What about makeups?</p>
                <p className="text-gray-700">Missed a class? Use our convenient online booking system to reschedule to another class within the month.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-2">Are there sibling discounts?</p>
                <p className="text-gray-700">Contact us at 317-681-2424 for information about family and sibling discounts on multiple plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
