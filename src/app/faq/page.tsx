import { faqs } from '@/data/studio'
import Link from 'next/link'

export default function FAQPage() {
  const categories = [
    {
      title: 'Getting Started',
      questions: faqs.slice(0, 3),
    },
    {
      title: 'Classes & Schedule',
      questions: [
        {
          id: 100,
          question: 'How often should my child attend?',
          answer: 'Once a week is a great starting point. Many students progress to twice weekly as they advance. It\'s totally flexible based on your schedule and goals.',
        },
        {
          id: 101,
          question: 'Are classes year-round?',
          answer: 'Yes! We offer classes year-round with minor breaks during holidays. Summer camps and special workshops are also available.',
        },
      ],
    },
    {
      title: 'Billing & Enrollment',
      questions: [
        {
          id: 102,
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards, debit cards, and ACH bank transfers. Online billing is coming soon!',
        },
        {
          id: 103,
          question: 'When is payment due?',
          answer: 'Monthly payments are due on the 1st of each month. Class packages are paid upfront.',
        },
      ],
    },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Frequently Asked Questions</h1>
          <p className="text-xl text-white/90 animate-fade-in">Find answers to common questions about our classes and studio</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((category, idx) => (
            <div key={idx} className="mb-16 animate-fade-in">
              <h2 className="text-2xl font-bold text-primary mb-8 pb-4 border-b-2 border-primary animate-fade-in">
                {category.title}
              </h2>
              <div className="space-y-4 animate-stagger">
                {category.questions.map((faq) => (
                  <details
                    key={faq.id}
                    className="group border border-gray-200 rounded-lg overflow-hidden hover:border-primary transition hover-lift"
                  >
                    <summary className="p-6 cursor-pointer font-bold text-lg flex justify-between items-center group-open:bg-primary/5 group-open:text-primary transition">
                      <span>{faq.question}</span>
                      <span className="text-2xl group-open:rotate-45 transition flex-shrink-0 ml-4">+</span>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 border-t border-gray-200 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* Contact Section */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12 mt-16 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 animate-fade-in">Still Have Questions?</h2>
            <p className="text-gray-700 mb-8 text-lg">
              Didn't find the answer you're looking for? Our team is here to help!
            </p>
            <div className="grid md:grid-cols-2 gap-6 animate-stagger">
              <a
                href="tel:+13176812424"
                className="p-6 bg-white rounded-lg border-2 border-primary hover:shadow-lg transition hover-lift"
              >
                <p className="text-sm text-gray-600 mb-2">Call Us</p>
                <p className="text-2xl font-bold text-primary">(317) 681-2424</p>
                <p className="text-sm text-gray-600 mt-2">Mon-Fri 4-8 PM • Sat 10 AM-2 PM</p>
              </a>
              <Link
                href="/contact"
                className="p-6 bg-white rounded-lg border-2 border-primary hover:shadow-lg transition hover-lift"
              >
                <p className="text-sm text-gray-600 mb-2">Email Us</p>
                <p className="text-xl font-bold text-primary break-all">taylor@vandydancecompany.com</p>
                <p className="text-sm text-gray-600 mt-2">Response within 2 hours</p>
              </Link>
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition hover-lift"
              >
                Contact Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 animate-fade-in">Ready to Start?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-stagger">
            <Link
              href="/trial"
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition hover-lift"
            >
              Book Free Trial
            </Link>
            <Link
              href="/classes"
              className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 transition hover-lift"
            >
              View Classes
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
