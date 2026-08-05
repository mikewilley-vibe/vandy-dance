'use client'

import { useState } from 'react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      setStatus('success')
      setMessage('Thanks for joining — we will keep you posted.')
      setEmail('')

      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 3000)
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <section className="border-t border-navy/10 bg-mist/80 py-16 md:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="eyebrow">Studio notes</p>
        <h2 className="display-title mt-3 text-3xl md:text-4xl">Stay close to what&apos;s next</h2>
        <p className="prose-body mx-auto mt-3 max-w-md">
          Recitals, camps, and quiet studio updates — sent only when it&apos;s worth opening.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className="flex-1 rounded-md border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary disabled:opacity-50"
          >
            {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm ${status === 'success' ? 'text-navy' : 'text-blush'}`}>
            {message}
          </p>
        )}
      </div>
    </section>
  )
}
