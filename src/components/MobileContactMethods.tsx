'use client'

import Link from 'next/link'
import { MessageCircle, Phone, Mail } from 'lucide-react'

export default function MobileContactMethods() {
  const methods = [
    {
      name: 'WhatsApp',
      description: 'Message us on WhatsApp for quick responses',
      link: 'https://wa.me/13176812424?text=Hi%20Vandy%20Dance!%20I%20have%20a%20question%20about%20your%20classes.',
      icon: MessageCircle,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      name: 'Phone',
      description: 'Call us during business hours',
      link: 'tel:+13176812424',
      icon: Phone,
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      name: 'Email',
      description: 'Send us an email anytime',
      link: 'mailto:vandydancecompany@gmail.com',
      icon: Mail,
      color: 'bg-purple-500 hover:bg-purple-600',
    },
  ]

  return (
    <section className="py-12 px-4 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Quick Contact Methods</h2>
        <p className="text-center text-gray-600 mb-10">Reach out to us in the way that works best for you</p>

        <div className="grid gap-4 md:grid-cols-3">
          {methods.map((method) => {
            const Icon = method.icon
            return (
              <a
                key={method.name}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`${method.color} text-white p-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg`}
              >
                <div className="flex items-center justify-center mb-3">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{method.name}</h3>
                <p className="text-sm text-center opacity-90">{method.description}</p>
              </a>
            )
          })}
        </div>

        <div className="mt-12 bg-white rounded-xl border-2 border-blue-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📞 Studio Hours</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <p className="font-semibold text-gray-900">Monday - Friday</p>
              <p className="text-gray-600">4:00 PM - 8:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Saturday</p>
              <p className="text-gray-600">10:00 AM - 2:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Phone</p>
              <p className="text-gray-600">317-681-2424</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Location</p>
              <p className="text-gray-600">249 N Madison Ave, Greenwood, IN</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
