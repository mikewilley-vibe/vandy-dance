'use client'

import { useState, useMemo } from 'react'
import { Filter, X } from 'lucide-react'
import { classes } from '@/data/studio'
import Link from 'next/link'

export default function ClassesPage() {
  const [selectedAge, setSelectedAge] = useState<string>('')
  const [selectedStyle, setSelectedStyle] = useState<string>('')
  const [selectedLevel, setSelectedLevel] = useState<string>('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Get unique values for filters
  const ageGroups = [...new Set(classes.map(c => c.ageGroup))].sort()
  const styles = [...new Set(classes.map(c => c.style))].sort()
  const levels = [...new Set(classes.map(c => c.level))].sort()

  // Filter classes
  const filteredClasses = useMemo(() => {
    return classes.filter(cls => {
      if (selectedAge && cls.ageGroup !== selectedAge) return false
      if (selectedStyle && cls.style !== selectedStyle) return false
      if (selectedLevel && cls.level !== selectedLevel) return false
      return true
    })
  }, [selectedAge, selectedStyle, selectedLevel])

  const clearFilters = () => {
    setSelectedAge('')
    setSelectedStyle('')
    setSelectedLevel('')
  }

  const hasActiveFilters = selectedAge || selectedStyle || selectedLevel

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Class Schedule</h1>
          <p className="text-xl text-white/90 animate-fade-in">Find the perfect class for your age and skill level</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Desktop Filters */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Filter size={20} />
                Filters
              </h2>

              {/* Age Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-sm mb-3 text-gray-700">Age Group</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary">
                    <input
                      type="radio"
                      name="age"
                      value=""
                      checked={selectedAge === ''}
                      onChange={(e) => setSelectedAge(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">All Ages</span>
                  </label>
                  {ageGroups.map(age => (
                    <label key={age} className="flex items-center gap-2 cursor-pointer hover:text-primary">
                      <input
                        type="radio"
                        name="age"
                        value={age}
                        checked={selectedAge === age}
                        onChange={(e) => setSelectedAge(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{age} years</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Style Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-sm mb-3 text-gray-700">Dance Style</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary">
                    <input
                      type="radio"
                      name="style"
                      value=""
                      checked={selectedStyle === ''}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">All Styles</span>
                  </label>
                  {styles.map(style => (
                    <label key={style} className="flex items-center gap-2 cursor-pointer hover:text-primary">
                      <input
                        type="radio"
                        name="style"
                        value={style}
                        checked={selectedStyle === style}
                        onChange={(e) => setSelectedStyle(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-sm mb-3 text-gray-700">Experience Level</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-primary">
                    <input
                      type="radio"
                      name="level"
                      value=""
                      checked={selectedLevel === ''}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">All Levels</span>
                  </label>
                  {levels.map(level => (
                    <label key={level} className="flex items-center gap-2 cursor-pointer hover:text-primary">
                      <input
                        type="radio"
                        name="level"
                        value={level}
                        checked={selectedLevel === level}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2 text-sm text-primary border border-primary rounded-lg hover:bg-primary/5 transition font-semibold"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Mobile Filters Button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full px-4 py-3 bg-white border-2 border-primary text-primary rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-primary/5 transition"
            >
              <Filter size={20} />
              Filters
            </button>

            {showMobileFilters && (
              <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setShowMobileFilters(false)} />
            )}

            {showMobileFilters && (
              <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 z-50 md:hidden max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold text-lg">Filters</h2>
                  <button onClick={() => setShowMobileFilters(false)} className="p-1">
                    <X size={24} />
                  </button>
                </div>

                {/* Age Filter */}
                <div className="mb-6">
                  <h3 className="font-bold text-sm mb-3 text-gray-700">Age Group</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="age"
                        value=""
                        checked={selectedAge === ''}
                        onChange={(e) => setSelectedAge(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">All Ages</span>
                    </label>
                    {ageGroups.map(age => (
                      <label key={age} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="age"
                          value={age}
                          checked={selectedAge === age}
                          onChange={(e) => setSelectedAge(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">{age} years</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Style Filter */}
                <div className="mb-6">
                  <h3 className="font-bold text-sm mb-3 text-gray-700">Dance Style</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="style"
                        value=""
                        checked={selectedStyle === ''}
                        onChange={(e) => setSelectedStyle(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">All Styles</span>
                    </label>
                    {styles.map(style => (
                      <label key={style} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="style"
                          value={style}
                          checked={selectedStyle === style}
                          onChange={(e) => setSelectedStyle(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">{style}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div className="mb-6">
                  <h3 className="font-bold text-sm mb-3 text-gray-700">Experience Level</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="level"
                        value=""
                        checked={selectedLevel === ''}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">All Levels</span>
                    </label>
                    {levels.map(level => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="level"
                          value={level}
                          checked={selectedLevel === level}
                          onChange={(e) => setSelectedLevel(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="w-full px-4 py-2 text-sm text-primary border border-primary rounded-lg hover:bg-primary/5 transition font-semibold"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Classes Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {filteredClasses.length} Class{filteredClasses.length !== 1 ? 'es' : ''}
              </h2>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:text-secondary transition font-semibold"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {filteredClasses.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6 animate-stagger">
                {filteredClasses.map(cls => (
                  <div
                    key={cls.id}
                    className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition hover:border-primary hover-lift"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary">{cls.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">with {cls.instructor}</p>
                      </div>
                      {cls.recommended && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">
                          Recommended for Beginners
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 mb-6 text-sm">
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Age Group:</span>
                        <span>{cls.ageGroup} years</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Style:</span>
                        <span>{cls.style}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Level:</span>
                        <span>{cls.level}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Schedule:</span>
                        <span>{cls.time}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Duration:</span>
                        <span>{cls.duration}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-gray-600 min-w-24">Attire:</span>
                        <span className="text-xs">{cls.attire}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-6">{cls.description}</p>

                    <div className="flex gap-3">
                      <Link
                        href="/trial"
                        className="flex-1 text-center px-4 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition font-bold text-sm"
                      >
                        Try Free
                      </Link>
                      <Link
                        href="/enroll"
                        className="flex-1 text-center px-4 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition font-bold text-sm"
                      >
                        Enroll
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-lg mb-4">No classes match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition font-bold"
                >
                  Clear Filters & Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-gray-50 py-12 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4 animate-fade-in">Still have questions?</h2>
          <p className="text-gray-600 mb-6 animate-fade-in">Contact us or book a free trial class today!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-stagger">
            <Link
              href="/trial"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition font-bold hover-lift"
            >
              Book Free Trial
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition font-bold hover-lift"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
