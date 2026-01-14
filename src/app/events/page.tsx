'use client'

import Link from 'next/link'
import { events } from '@/data/studio'
import { Calendar, Clock, MapPin } from 'lucide-react'

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#1e4fa3] to-[#2563eb] text-white py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Events & Performances</h1>
          <p className="text-xl text-blue-100 mb-8">
            Upcoming recitals, competitions, and special events at Vandy Dance Company
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => (
              <div
                key={event.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Event Type Badge */}
                <div className="bg-gradient-to-r from-[#1e4fa3] to-[#2563eb] px-4 py-2">
                  <span className="inline-block bg-white text-[#1e4fa3] px-3 py-1 rounded-full text-sm font-semibold">
                    {event.type}
                  </span>
                </div>

                {/* Event Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.name}</h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-[#1e4fa3] mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{event.date}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#1e4fa3] mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{event.time}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#1e4fa3] mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{event.description}</p>

                  {/* Countdown */}
                  <div className="bg-blue-50 rounded-lg p-3 mb-6 text-center">
                    <p className="text-sm text-gray-600">Coming in</p>
                    <p className="text-2xl font-bold text-[#1e4fa3]">{event.daysUntil} days</p>
                  </div>

                  <Link
                    href="/trial"
                    className="block w-full bg-gradient-to-r from-[#1e4fa3] to-[#2563eb] text-white text-center py-2 rounded-lg font-semibold hover:shadow-lg transition-shadow duration-200"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#1e4fa3] to-[#2563eb] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Don't Miss Out!</h2>
          <p className="text-xl text-blue-100 mb-8">
            Register for a trial class today and become part of the Vandy Dance family
          </p>
          <Link
            href="/trial"
            className="inline-block bg-white text-[#1e4fa3] px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors duration-200"
          >
            Book Your Trial
          </Link>
        </div>
      </section>
    </div>
  )
}
