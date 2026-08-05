'use client'

import Link from 'next/link'
import { FormEvent, useId, useRef, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'

const AGE_OPTIONS = ['3-5', '6-8', '9-12', '13-17', '18+'] as const
const STYLE_OPTIONS = [
  'Ballet',
  'Jazz',
  'Hip Hop',
  'Contemporary',
  'Zumba',
  'Not sure — suggest one!',
] as const

type Status = 'idle' | 'submitting' | 'success' | 'error'

type FormErrors = {
  age?: string
  style?: string
  studentName?: string
  email?: string
  phone?: string
  terms?: string
}

const fieldClass =
  'w-full rounded-md border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15 disabled:cursor-not-allowed disabled:bg-mist'
const errorFieldClass =
  'w-full rounded-md border border-blush bg-white px-4 py-3 text-ink outline-none transition focus:border-blush focus:ring-2 focus:ring-blush/20'

export default function TrialBookingForm() {
  const baseId = useId()
  const statusRef = useRef<HTMLDivElement>(null)

  const [age, setAge] = useState('')
  const [style, setStyle] = useState('')
  const [studentName, setStudentName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!age) next.age = 'Please select an age group.'
    if (!style) next.style = 'Please select a dance style.'
    if (!studentName.trim()) next.studentName = 'Enter the student\'s name.'
    if (!email.trim()) {
      next.email = 'Enter a contact email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!phone.trim()) {
      next.phone = 'Enter a phone number.'
    } else if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a 10-digit phone number.'
    }
    if (!termsAccepted) next.terms = 'Please agree to the terms to continue.'
    return next
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    setStatus('submitting')

    const subject = encodeURIComponent(`Free Trial Request — ${studentName.trim()}`)
    const body = encodeURIComponent(
      [
        'Hi Vandy Dance Team,',
        '',
        'I would like to book a free trial class.',
        '',
        `Student name: ${studentName.trim()}`,
        `Age group: ${age}`,
        `Style interest: ${style}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone.trim()}`,
        notes.trim() ? `Notes: ${notes.trim()}` : null,
        '',
        'Thanks!',
      ]
        .filter(Boolean)
        .join('\n')
    )

    try {
      // Brief pause so the submitting state is perceptible, then hand off to email.
      await new Promise((resolve) => setTimeout(resolve, 450))
      window.location.href = `mailto:taylor@vandydancecompany.com?subject=${subject}&body=${body}`
      setStatus('success')
      requestAnimationFrame(() => statusRef.current?.focus())
    } catch {
      setStatus('error')
      requestAnimationFrame(() => statusRef.current?.focus())
    }
  }

  const resetForm = () => {
    setAge('')
    setStyle('')
    setStudentName('')
    setEmail('')
    setPhone('')
    setNotes('')
    setTermsAccepted(false)
    setErrors({})
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="border border-navy/10 bg-white p-8 text-center outline-none md:p-12"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white">
          <Check className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="font-display text-3xl font-medium text-navy md:text-4xl">Trial request ready</h2>
        <p className="prose-body mx-auto mt-3 max-w-md">
          Your email draft should be open with the trial details filled in. Send it and we&apos;ll
          confirm your class within about 2 hours.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="tel:+13176812424" className="btn-primary">
            Call (317) 681-2424
          </a>
          <button type="button" onClick={resetForm} className="btn-secondary">
            Book another trial
          </button>
        </div>
      </div>
    )
  }

  const isSubmitting = status === 'submitting'

  return (
    <div className="border border-navy/10 bg-white p-6 md:p-10">
      <div className="mb-8">
        <p className="eyebrow">Free trial</p>
        <h2 id={`${baseId}-form-title`} className="mt-2 font-display text-3xl font-medium text-navy md:text-4xl">
          Quick registration
        </h2>
        <p className="prose-body mt-2">
          Tell us a little about the dancer and we&apos;ll help you pick the right first class.
        </p>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className="outline-none"
      >
        {status === 'error' && Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            Please fix the highlighted fields below, then try again.
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={`${baseId}-form-title`}
        className="space-y-8"
      >
        <fieldset disabled={isSubmitting} className="space-y-3">
          <legend className="text-base font-semibold text-ink">
            What age group? <span className="text-blush">*</span>
          </legend>
          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            role="radiogroup"
            aria-required="true"
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? `${baseId}-age-error` : undefined}
          >
            {AGE_OPTIONS.map((option) => {
              const selected = age === option
              return (
                <label
                  key={option}
                  className={`flex min-h-12 cursor-pointer items-center justify-center rounded-md border px-3 py-3 text-center text-sm font-semibold transition focus-within:ring-2 focus-within:ring-navy/20 ${
                    selected
                      ? 'border-navy bg-navy/5 text-navy'
                      : 'border-navy/15 bg-white text-ink hover:border-navy/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="age"
                    value={option}
                    checked={selected}
                    onChange={() => {
                      setAge(option)
                      setErrors((prev) => ({ ...prev, age: undefined }))
                    }}
                    className="sr-only"
                  />
                  {option}
                </label>
              )
            })}
          </div>
          {errors.age ? (
            <p id={`${baseId}-age-error`} className="text-sm text-red-600">
              {errors.age}
            </p>
          ) : null}
        </fieldset>

        <fieldset disabled={isSubmitting} className="space-y-3">
          <legend className="text-base font-semibold text-ink">
            What style interests you? <span className="text-blush">*</span>
          </legend>
          <div
            className="grid gap-2 sm:grid-cols-2"
            role="radiogroup"
            aria-required="true"
            aria-invalid={Boolean(errors.style)}
            aria-describedby={errors.style ? `${baseId}-style-error` : undefined}
          >
            {STYLE_OPTIONS.map((option) => {
              const selected = style === option
              return (
                <label
                  key={option}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm font-medium transition focus-within:ring-2 focus-within:ring-navy/20 ${
                    selected
                      ? 'border-navy bg-navy/5 text-navy'
                      : 'border-navy/15 bg-white text-ink hover:border-navy/40'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? 'border-navy' : 'border-navy/25'
                    }`}
                    aria-hidden="true"
                  >
                    {selected ? <span className="h-2 w-2 rounded-full bg-navy" /> : null}
                  </span>
                  <input
                    type="radio"
                    name="style"
                    value={option}
                    checked={selected}
                    onChange={() => {
                      setStyle(option)
                      setErrors((prev) => ({ ...prev, style: undefined }))
                    }}
                    className="sr-only"
                  />
                  {option}
                </label>
              )
            })}
          </div>
          {errors.style ? (
            <p id={`${baseId}-style-error`} className="text-sm text-red-600">
              {errors.style}
            </p>
          ) : null}
        </fieldset>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor={`${baseId}-student`} className="mb-2 block text-sm font-semibold text-ink">
              Student name <span className="text-blush">*</span>
            </label>
            <input
              id={`${baseId}-student`}
              name="studentName"
              type="text"
              autoComplete="name"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value)
                setErrors((prev) => ({ ...prev, studentName: undefined }))
              }}
              placeholder="First and last name"
              required
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? `${baseId}-student-error` : undefined}
              disabled={isSubmitting}
              className={errors.studentName ? errorFieldClass : fieldClass}
            />
            {errors.studentName ? (
              <p id={`${baseId}-student-error`} className="mt-1 text-sm text-red-600">
                {errors.studentName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${baseId}-email`} className="mb-2 block text-sm font-semibold text-ink">
              Parent/guardian email <span className="text-blush">*</span>
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setErrors((prev) => ({ ...prev, email: undefined }))
              }}
              placeholder="you@email.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
              disabled={isSubmitting}
              className={errors.email ? errorFieldClass : fieldClass}
            />
            {errors.email ? (
              <p id={`${baseId}-email-error`} className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${baseId}-phone`} className="mb-2 block text-sm font-semibold text-ink">
              Phone number <span className="text-blush">*</span>
            </label>
            <input
              id={`${baseId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                setErrors((prev) => ({ ...prev, phone: undefined }))
              }}
              placeholder="(317) 555-0100"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${baseId}-phone-error` : undefined}
              disabled={isSubmitting}
              className={errors.phone ? errorFieldClass : fieldClass}
            />
            {errors.phone ? (
              <p id={`${baseId}-phone-error`} className="mt-1 text-sm text-red-600">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor={`${baseId}-notes`} className="mb-2 block text-sm font-semibold text-ink">
            Anything we should know? <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={`${baseId}-notes`}
            name="notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Experience level, schedule preferences, injuries, or questions..."
            disabled={isSubmitting}
            className={`${fieldClass} resize-y`}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-terms`}
            className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition ${
              errors.terms
                ? 'border-blush bg-blush-light'
                : 'border-navy/15 bg-paper hover:border-navy/35'
            }`}
          >
            <input
              id={`${baseId}-terms`}
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                setTermsAccepted(e.target.checked)
                setErrors((prev) => ({ ...prev, terms: undefined }))
              }}
              required
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? `${baseId}-terms-error` : undefined}
              disabled={isSubmitting}
              className="mt-1 h-4 w-4 shrink-0 accent-navy"
            />
            <span className="text-sm text-muted">
              I agree to the{' '}
              <Link href="/terms" className="font-semibold text-navy underline-offset-2 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="font-semibold text-navy underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms ? (
            <p id={`${baseId}-terms-error`} className="mt-1 text-sm text-red-600">
              {errors.terms}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full !py-4 text-base disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Preparing request…
            </>
          ) : (
            'Book my free trial class'
          )}
        </button>

        <p className="text-center text-sm text-gray-500">
          After you send the request, we&apos;ll email a confirmation within about 2 hours.
        </p>
      </form>
    </div>
  )
}
