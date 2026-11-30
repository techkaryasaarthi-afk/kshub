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
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          placeholder="Enter your email"
          className="flex-1 px-4 py-2.5 rounded-lg text-sm text-[#0F172A] placeholder:text-[#64748B] bg-white outline-none transition-colors"
          style={{
            background: '#FFFFFF',
            border: `1px solid ${status === 'error' ? '#f87171' : '#CBD5E1'}`,
          }}
          onFocus={e => {
            if (status !== 'error') e.currentTarget.style.borderColor = '#0D9488'
          }}
          onBlur={e => {
            if (status !== 'error') e.currentTarget.style.borderColor = '#CBD5E1'
          }}
          aria-label="Email address for newsletter"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 text-white text-sm font-semibold rounded-lg transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
          style={{ background: '#D9A62E' }}
          onMouseEnter={e => {
            if (!loading) e.currentTarget.style.background = '#e3b544'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = '#D9A62E'
          }}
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
