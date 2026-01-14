'use client'

import { parentTestimonials } from '@/data/studio'
import { Star } from 'lucide-react'

export default function ParentTestimonials() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" style={{ animation: 'fadeIn 0.6s ease-out' }}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Parents Say</h2>
          <p className="text-lg text-gray-600">
            Real feedback from families who trust Vandy Dance Company
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {parentTestimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-8 border-l-4 border-[#1e4fa3] shadow-md hover:shadow-lg transition-shadow duration-300"
              style={{
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">"{testimonial.quote}"</p>

              {/* Author */}
              <p className="font-semibold text-gray-900">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
