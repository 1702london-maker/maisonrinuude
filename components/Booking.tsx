'use client'

import { forwardRef, useState } from 'react'

type FormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  message: string
}

const SERVICES = [
  'The Consultation',
  'The Studio',
  'The Residence',
  'The Estate',
  'The Finishing Club',
  'Add-on Service',
]

const Booking = forwardRef<HTMLElement>((_, ref) => {
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '',
    phone: '', service: '', message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <section className="booking" id="booking" ref={ref}>
      <div className="booking-inner">
        <div>
          <h2 className="booking-heading">
            Begin your<br /><em>design journey</em>
          </h2>
          <p className="booking-body">
            Tell us about your project and we&apos;ll follow up within one business day
            to schedule a complimentary discovery call.
          </p>
          <div className="availability-note">
            <span className="avail-dot"></span>
            Accepting new projects for Q1 2025
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="form-success">
              <div className="form-success-icon">✦</div>
              <div className="form-success-msg">Thank you for reaching out.</div>
              <p className="form-success-sub">We&apos;ll be in touch within one business day.</p>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-title">Enquiry Form</div>

              <div className="form-2col">
                <div className="form-row">
                  <label>First Name</label>
                  <input required value={form.firstName} onChange={set('firstName')} />
                </div>
                <div className="form-row">
                  <label>Last Name</label>
                  <input required value={form.lastName} onChange={set('lastName')} />
                </div>
              </div>

              <div className="form-row">
                <label>Email Address</label>
                <input type="email" required value={form.email} onChange={set('email')} />
              </div>

              <div className="form-row">
                <label>Phone</label>
                <input type="tel" value={form.phone} onChange={set('phone')} />
              </div>

              <div className="form-row">
                <label>Service Interest</label>
                <select value={form.service} onChange={set('service')}>
                  <option value="">Select a package</option>
                  {SERVICES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div className="form-row">
                <label>Tell us about your project</label>
                <textarea
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Describe your space, goals, and timeline..."
                />
              </div>

              {error && <p style={{ color: 'red', fontSize: '12px', marginBottom: '8px' }}>{error}</p>}

              <button className="btn-submit" type="submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Enquiry'}
              </button>
              <p className="form-note">We respond within one business day.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
})

Booking.displayName = 'Booking'

export default Booking
