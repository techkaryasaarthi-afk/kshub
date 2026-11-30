'use client'

import { useState } from 'react'
import { ApiService } from '../../services/api.service'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate(email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setLoading(true)
    setStatus('idle')

    try {
      const res = await ApiService.subscribeNewsletter(email)
      if (res.success) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
        setErrorMessage(res.message || 'Subscription failed. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Unable to reach server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-xl px-5 py-4 text-sm font-medium transition-all"
        style={{
          background: 'rgba(14,158,131,0.12)',
          border: '1px solid rgba(14,158,131,0.3)',
          color: '#0F766E',
        }}
      >
        ✓ You&apos;re subscribed to KS Hub updates! Check your inbox soon.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex items-center gap-2 max-w-md w-full">
        <input
          type="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          placeholder="Enter your email"
          className={`flex-1 min-w-0 px-4 py-2.5 rounded-full text-sm text-slate-900 placeholder:text-slate-500 bg-white outline-none transition-colors border focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 ${
            status === 'error' ? 'border-red-400' : 'border-slate-300'
          }`}
          aria-label="Email address for newsletter"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
        >
          {loading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-1.5 text-xs text-red-500">{errorMessage}</p>
      )}
    </form>
  )
}
