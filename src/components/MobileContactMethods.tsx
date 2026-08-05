'use client'

import { MessageCircle, Phone, Mail } from 'lucide-react'

export default function MobileContactMethods() {
  const methods = [
    {
      name: 'WhatsApp',
      description: 'Quick questions, quick replies',
      link: 'https://wa.me/13176812424?text=Hi%20Vandy%20Dance!%20I%20have%20a%20question%20about%20your%20classes.',
      icon: MessageCircle,
    },
    {
      name: 'Phone',
      description: 'Call during studio hours',
      link: 'tel:+13176812424',
      icon: Phone,
    },
    {
      name: 'Email',
      description: 'Write anytime — we respond soon',
      link: 'mailto:taylor@vandydancecompany.com',
      icon: Mail,
    },
  ]

  return (
    <section className="section-pad bg-mist/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="eyebrow">Reach us</p>
          <h2 className="display-title mt-3 text-3xl md:text-4xl">Choose the easiest way</h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {methods.map((method) => {
            const Icon = method.icon
            return (
              <a
                key={method.name}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="border border-navy/10 bg-white p-6 text-center transition hover:border-navy/30"
              >
                <Icon className="mx-auto h-6 w-6 text-blush" />
                <h3 className="mt-4 font-display text-2xl font-medium text-navy">{method.name}</h3>
                <p className="prose-body mt-2 text-sm">{method.description}</p>
              </a>
            )
          })}
        </div>

        <div className="mt-10 border border-navy/10 bg-white/70 p-6 md:p-8">
          <h3 className="font-display text-2xl font-medium text-navy">Studio hours</h3>
          <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
            <div>
              <p className="font-semibold text-ink">Monday – Friday</p>
              <p className="text-muted">4:00 PM – 8:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Saturday</p>
              <p className="text-muted">10:00 AM – 2:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Phone</p>
              <p className="text-muted">(317) 681-2424</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Location</p>
              <p className="text-muted">249 N Madison Ave, Greenwood, IN</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
