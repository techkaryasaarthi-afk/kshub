'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { ApiService } from '../../services/api.service'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const validate = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  const isEmailValid = email.length === 0 || validate(email)
  const showValidation = email.length > 0 && !isEmailValid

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
        role="status"
        className="rounded-xl px-5 py-4 text-sm font-medium transition-all animate-in fade-in slide-in-from-bottom-1 duration-300"
        style={{
          background: 'rgba(14,158,131,0.12)',
          border: '1px solid rgba(14,158,131,0.3)',
          color: '#0F766E',
        }}
      >
        <span className="inline-flex items-center gap-2"><CheckCircle2 size={18} /> You&apos;re subscribed to KS Hub updates! Check your inbox soon.</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={`group bg-white/95 dark:bg-slate-800/80 rounded-xl p-1.5 shadow-inner flex items-center gap-1.5 max-w-md w-full border transition-all ${showValidation ? 'border-rose-400/70 focus-within:ring-2 focus-within:ring-rose-500/15' : 'border-transparent focus-within:border-teal-500/60 focus-within:ring-2 focus-within:ring-teal-500/20'}`}>
        <input
          type="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          aria-invalid={showValidation}
          aria-describedby={showValidation ? 'newsletter-validation' : status === 'error' ? 'newsletter-error' : undefined}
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
        <p id="newsletter-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errorMessage}</p>
      )}
      {showValidation && status !== 'error' && (
        <p id="newsletter-validation" className="mt-1.5 text-xs text-amber-700 dark:text-amber-300">Enter a valid email address to subscribe.</p>
      )}
    </form>
  )
}
