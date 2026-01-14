'use client'

import { studentSpotlights } from '@/data/studio'
import { Star, Trophy } from 'lucide-react'

export default function StudentSpotlights() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" style={{ animation: 'fadeIn 0.6s ease-out' }}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
          <p className="text-lg text-gray-600">
            Meet some of our amazing students and their dance journey
          </p>
        </div>

        {/* Spotlights Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {studentSpotlights.map((spotlight, index) => (
            <div
              key={spotlight.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-blue-100"
              style={{
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              <div className="bg-gradient-to-r from-[#1e4fa3] to-[#2563eb] p-6 text-white">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold">{spotlight.name}</h3>
                  <Trophy className="w-6 h-6" />
                </div>
                <p className="text-blue-100 text-sm">{spotlight.startedWith}</p>
              </div>

              <div className="p-6">
                {/* Achievement */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <p className="font-semibold text-gray-900">{spotlight.achievement}</p>
                  </div>
                </div>

                {/* Story */}
                <p className="text-gray-700 mb-4 leading-relaxed">{spotlight.story}</p>

                {/* Dance Styles */}
                <div className="flex flex-wrap gap-2">
                  {spotlight.styles.map((style) => (
                    <span
                      key={style}
                      className="bg-blue-100 text-[#1e4fa3] px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
