import React from 'react'
import './process-overview.css'

const STEPS = [
  { title: 'Free Strategy Call', detail: '15–30 minutes', icon: 'phone' },
  { title: 'Borrowing & Structure Assessment', icon: 'search' },
  { title: 'Lender Selection & Pre-Approval', icon: 'bank' },
  { title: 'Property Purchase or Refinance', icon: 'home' },
  { title: 'Settlement & Ongoing Review', icon: 'check' }
]

function Icon({ name }) {
  switch (name) {
    case 'phone':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.63A2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.12 1.05.38 2.07.78 3.03a2 2 0 0 1-.45 2.11L8.91 10.09a16 16 0 0 0 6 6l1.23-1.23a2 2 0 0 1 2.11-.45c.96.4 1.98.66 3.03.78A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'search':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'bank':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 11l9-6 9 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 11v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'home':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 11l9-7 9 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
  }
}

export default function ProcessOverview() {
  return (
    <section className="process-overview container mx-auto p-6" aria-labelledby="process-overview-heading">
      <div className="header mb-6 text-center">
        <h2 id="process-overview-heading" className="text-4xl font-extrabold">8. Simple Process Overview</h2>
        <p className="mt-2 text-gray-600">Goal: Reduce friction.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 items-start">
        <div className="steps-grid grid gap-4">
          {STEPS.map((s, i) => (
            <article key={i} className="step-card flex items-start gap-4 p-4 rounded-lg" tabIndex={0}>
              <div className="icon bg-indigo-600 text-white rounded-md w-12 h-12 flex items-center justify-center flex-shrink-0">
                <Icon name={s.icon} />
              </div>
              <div>
                <h3 className="step-title font-semibold text-lg">{s.title}</h3>
                {s.detail && <p className="text-sm text-gray-500">{s.detail}</p>}
              </div>
            </article>
          ))}
        </div>

        <aside className="p-6 bg-gradient-to-tr from-white to-gray-50 rounded-xl shadow-sm">
          <h4 className="text-xl font-semibold mb-2">Ready to get started?</h4>
          <p className="text-gray-600 mb-4">Book a free strategy call and we'll tailor the process to your situation.</p>
          <a href="#contact" className="btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M22 12v6a2 2 0 0 1-2 2H4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 6l-4-4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Book Free Call
          </a>
        </aside>
      </div>
    </section>
  )
}
