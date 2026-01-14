'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Create a simple email notification (you can integrate with a service like SendGrid, Mailchimp, etc.)
      // For now, we'll just show a success message
      setStatus('success')
      setMessage('Thanks for subscribing! Check your email for updates.')
      setEmail('')

      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 3000)
    } catch (error) {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-[#1e4fa3] to-[#2563eb] text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-white/20 p-3 rounded-full mb-4">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Stay Updated</h2>
          <p className="text-lg text-blue-100 mb-6">
            Get news about upcoming performances, events, and special offers straight to your inbox
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-8 py-3 bg-white text-[#1e4fa3] font-bold rounded-lg hover:bg-blue-50 transition-colors duration-200 disabled:opacity-50"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {message && (
          <div className={`mt-4 text-center text-sm ${status === 'success' ? 'text-green-100' : 'text-red-100'}`}>
            {message}
          </div>
        )}

        <p className="text-center text-sm text-blue-100 mt-4">
          We'll never spam you. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
