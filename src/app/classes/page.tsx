'use client'

import { useState, useMemo } from 'react'
import { Filter, X } from 'lucide-react'
import { classes } from '@/data/studio'
import Link from 'next/link'

export default function ClassesPage() {
  const [selectedAge, setSelectedAge] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const ageGroups = [...new Set(classes.map((c) => c.ageGroup))].sort()
  const styles = [...new Set(classes.map((c) => c.style))].sort()
  const levels = [...new Set(classes.map((c) => c.level))].sort()

  const filteredClasses = useMemo(() => {
    return classes.filter((cls) => {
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

  const FilterGroup = ({
    title,
    name,
    value,
    options,
    onChange,
    suffix = '',
  }: {
    title: string
    name: string
    value: string
    options: string[]
    onChange: (v: string) => void
    suffix?: string
  }) => (
    <div className="mb-6">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{title}</h3>
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-ink hover:text-navy">
          <input
            type="radio"
            name={name}
            value=""
            checked={value === ''}
            onChange={(e) => onChange(e.target.value)}
            className="accent-navy"
          />
          All
        </label>
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-sm text-ink hover:text-navy"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              className="accent-navy"
            />
            {option}
            {suffix}
          </label>
        ))}
      </div>
    </div>
  )

  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-soft">
            Schedule
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Class schedule
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Find the right class for your age, style, and experience.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="hidden lg:block">
            <div className="sticky top-24 border border-navy/10 bg-white p-6">
              <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-medium text-navy">
                <Filter size={18} />
                Filters
              </h2>
              <FilterGroup
                title="Age group"
                name="age"
                value={selectedAge}
                options={ageGroups}
                onChange={setSelectedAge}
                suffix=" years"
              />
              <FilterGroup
                title="Dance style"
                name="style"
                value={selectedStyle}
                options={styles}
                onChange={setSelectedStyle}
              />
              <FilterGroup
                title="Experience"
                name="level"
                value={selectedLevel}
                options={levels}
                onChange={setSelectedLevel}
              />
              {hasActiveFilters && (
                <button onClick={clearFilters} className="btn-secondary w-full !min-h-10 text-sm">
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="btn-secondary w-full"
            >
              <Filter size={18} />
              Filters
            </button>

            {showMobileFilters && (
              <>
                <div
                  className="fixed inset-0 z-40 bg-navy/40"
                  onClick={() => setShowMobileFilters(false)}
                />
                <div className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto border-t border-navy/10 bg-paper p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-display text-xl font-medium text-navy">Filters</h2>
                    <button onClick={() => setShowMobileFilters(false)} aria-label="Close filters">
                      <X size={22} />
                    </button>
                  </div>
                  <FilterGroup
                    title="Age group"
                    name="age-mobile"
                    value={selectedAge}
                    options={ageGroups}
                    onChange={setSelectedAge}
                    suffix=" years"
                  />
                  <FilterGroup
                    title="Dance style"
                    name="style-mobile"
                    value={selectedStyle}
                    options={styles}
                    onChange={setSelectedStyle}
                  />
                  <FilterGroup
                    title="Experience"
                    name="level-mobile"
                    value={selectedLevel}
                    options={levels}
                    onChange={setSelectedLevel}
                  />
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="btn-primary mt-2 w-full"
                  >
                    Show results
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl font-medium text-navy">
                {filteredClasses.length} class{filteredClasses.length !== 1 ? 'es' : ''}
              </h2>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-navy underline-offset-2 hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredClasses.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 animate-stagger">
                {filteredClasses.map((cls) => (
                  <article
                    key={cls.id}
                    className="flex flex-col border border-navy/10 bg-white p-6 transition hover:border-navy/30"
                  >
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-medium text-navy">{cls.name}</h3>
                        <p className="mt-1 text-sm text-muted">with {cls.instructor}</p>
                      </div>
                      {cls.recommended && (
                        <span className="shrink-0 border border-blush/40 bg-blush-light px-2.5 py-1 text-xs font-semibold text-navy">
                          Beginner-friendly
                        </span>
                      )}
                    </div>

                    <dl className="mb-5 space-y-2 text-sm">
                      {[
                        ['Age', `${cls.ageGroup} years`],
                        ['Style', cls.style],
                        ['Level', cls.level],
                        ['Schedule', cls.time],
                        ['Duration', cls.duration],
                        ['Attire', cls.attire],
                      ].map(([label, val]) => (
                        <div key={label} className="grid grid-cols-[88px_1fr] gap-2">
                          <dt className="font-semibold text-muted">{label}</dt>
                          <dd className="text-ink">{val}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="prose-body mb-6 flex-1 text-sm">{cls.description}</p>

                    <div className="flex gap-3">
                      <Link href="/trial" className="btn-secondary flex-1 !min-h-11 text-sm">
                        Try free
                      </Link>
                      <Link href="/enroll" className="btn-primary flex-1 !min-h-11 text-sm">
                        Enroll
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="border border-navy/10 bg-mist/40 py-16 text-center">
                <p className="text-muted">No classes match your filters.</p>
                <button onClick={clearFilters} className="btn-primary mt-6">
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="border-t border-navy/10 bg-mist/40 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="display-title text-3xl">Still deciding?</h2>
          <p className="prose-body mt-3">Book a free trial or reach out — we’re happy to help.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/trial" className="btn-primary">Book free trial</Link>
            <Link href="/contact" className="btn-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
