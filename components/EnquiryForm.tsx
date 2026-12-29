'use client'

import { useState } from 'react'

const SERVICES = ['The Consultation', 'The Studio', 'The Residence', 'The Estate', 'The Finishing Club', 'Add-on Service', 'Not sure yet']

type Props = {
  title?: string
  subtitle?: string
  defaultService?: string
}

export default function EnquiryForm({
  title = 'Request a consultation',
  subtitle = 'Tell us about your home. We reply within one business day.',
  defaultService = '',
}: Props) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', service: defaultService, message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) setDone(true)
      else setError('Something went wrong. Please try again or email us directly.')
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    }
    setSubmitting(false)
  }

  if (done) {
    return (
      <div className="form-success">
        <h3>Thank you for reaching out</h3>
        <p className="muted">A member of our studio will be in touch within one business day.</p>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-title">{title}</div>
      <p className="form-sub">{subtitle}</p>
      <div className="field-row">
        <div className="field"><label>First name</label><input required value={form.firstName} onChange={set('firstName')} /></div>
        <div className="field"><label>Last name</label><input required value={form.lastName} onChange={set('lastName')} /></div>
      </div>
      <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={set('email')} /></div>
      <div className="field"><label>Phone</label><input type="tel" value={form.phone} onChange={set('phone')} /></div>
      <div className="field">
        <label>Interested in</label>
        <select value={form.service} onChange={set('service')}>
          <option value="">Select a service</option>
          {SERVICES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="field"><label>About your project</label><textarea value={form.message} onChange={set('message')} placeholder="Rooms, timeline, style, anything you would like us to know" /></div>
      {error && <p className="form-error">{error}</p>}
      <button className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>{submitting ? 'Sending' : 'Send enquiry'}</button>
      <p className="form-note">Your details are only used to respond to your enquiry.</p>
    </form>
  )
}
