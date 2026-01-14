import Link from 'next/link'
import PricingComparison from '@/components/PricingComparison'

export default function EnrollPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Enroll Now</h1>
          <p className="text-xl text-white/90 animate-fade-in">Join our dance community and start your journey</p>
        </div>
      </section>

      {/* Enrollment Steps */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center animate-fade-in">Simple 3-Step Enrollment</h2>

          <div className="space-y-8 mb-16 animate-stagger">
            {[
              {
                number: '1',
                title: 'Book a Free Trial Class',
                desc: 'Experience our classes first with a complimentary lesson - no commitment needed',
                action: <Link href="/trial" className="text-primary font-bold hover:underline">Book your trial →</Link>,
              },
              {
                number: '2',
                title: 'Complete New Student Registration',
                desc: 'Fill out our online registration form with student and parent information',
                action: <a href="https://docs.google.com/forms/d/1BftQaoOODNiHNHWnAorxo_zfviupp-De_DnbfK6HNZc/viewform" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">Complete registration form →</a>,
              },
              {
                number: '3',
                title: 'Sign Student Agreement',
                desc: 'Download and complete our student agreement and contract',
                action: <a href="https://img1.wsimg.com/blobby/go/e8faa77d-c64b-4979-879e-230911977fdc/downloads/66d102ba-a9b1-4556-b9fb-a08f1cb3a20b/Vandy%20Dance%20Company%20Student%20Agreement%20Contract.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">Download agreement →</a>,
              },
              {
                number: '4',
                title: 'Start Your Classes!',
                desc: 'Attend your chosen class times and join our dance family',
                action: <p className="text-primary font-bold">See you in class!</p>,
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-6 hover-lift">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold">
                    {step.number}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-3">{step.desc}</p>
                  {step.action}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-16 animate-stagger">
            <div className="border-2 border-gray-200 rounded-xl p-8 hover:border-primary transition hover-lift">
              <h3 className="text-2xl font-bold text-primary mb-2">Monthly Classes</h3>
              <p className="text-gray-600 mb-6">Unlimited classes in one style</p>
              <div className="space-y-2 mb-6">
                <p className="text-2xl font-bold text-gray-900">$69/month</p>
                <p className="text-sm text-gray-600">Auto-renews monthly</p>
              </div>
              <button className="w-full px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition">
                Choose Monthly Plan
              </button>
              <ul className="mt-6 space-y-2 text-sm text-gray-700">
                <li>✓ Unlimited classes</li>
                <li>✓ Flexible schedule</li>
                <li>✓ Cancel anytime</li>
              </ul>
            </div>

            <div className="border-2 border-primary rounded-xl p-8 bg-primary/5 hover-lift">
              <div className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-bold mb-3">
                Popular
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Class Package</h3>
              <p className="text-gray-600 mb-6">Save with a 10-class package</p>
              <div className="space-y-2 mb-6">
                <p className="text-2xl font-bold text-gray-900">$119</p>
                <p className="text-sm text-gray-600">$11.90 per class</p>
              </div>
              <button className="w-full px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition">
                Get 10-Class Package
              </button>
              <ul className="mt-6 space-y-2 text-sm text-gray-700">
                <li>✓ 10 classes to use</li>
                <li>✓ Valid for 3 months</li>
                <li>✓ 14% savings</li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-gray-50 rounded-xl p-8 animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 animate-fade-in">Enrollment FAQs</h3>
            <div className="space-y-4 animate-stagger">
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
              ].map((item, i) => (
                <details key={i} className="group border border-gray-200 rounded-lg overflow-hidden">
                  <summary className="p-4 cursor-pointer font-bold flex justify-between items-center group-open:bg-primary/5 group-open:text-primary">
                    <span>{item.q}</span>
                    <span className="text-2xl group-open:rotate-45 transition">+</span>
                  </summary>
                  <div className="px-4 pb-4 text-gray-600 border-t border-gray-200">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <PricingComparison />

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 animate-fade-in">Ready to Join?</h2>
          <p className="text-lg text-white/90 mb-8 animate-fade-in">Pick your class and start dancing this week!</p>
          <Link
            href="/classes"
            className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg hover-lift"
          >
            View Classes & Enroll →
          </Link>
        </div>
      </section>
    </div>
  )
}
