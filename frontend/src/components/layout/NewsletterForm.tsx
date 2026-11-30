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
      <div className="bg-white/95 dark:bg-slate-800/80 rounded-xl p-1.5 shadow-inner flex items-center gap-1.5 max-w-md w-full">
        <input
          type="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          placeholder="Enter your email"
          className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none"
          aria-label="Email address for newsletter"
        />
        <button
          type="submit"
          disabled={loading}
          className="shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-1.5 text-xs text-red-400">{errorMessage}</p>
      )}
    </form>
  )
}
