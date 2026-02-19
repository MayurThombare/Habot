/**
 * components/steps/Step3ContactInfo.jsx
 * Step 3: parent name, email address, phone number.
 */

import FieldError from '../ui/FieldError'

/**
 * @param {{
 *   formData: object,
 *   errors: object,
 *   onChange: function,
 * }} props
 */
export default function Step3ContactInfo({ formData, errors, onChange }) {
  return (
    <div className="animate-fade-slide-in px-8 py-7 space-y-6">

      {/* Section heading */}
      <div>
        <h2 className="font-display text-2xl text-forest-900 leading-snug">
          Contact Information
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          How can we reach you? We'll be in touch within 1–2 business days.
        </p>
      </div>

      {/* ── Parent / Guardian Name ───────────────────────────── */}
      <div>
        <label htmlFor="parentName" className="field-label">
          Parent / Guardian Name <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <input
          id="parentName"
          type="text"
          placeholder="Full name"
          autoComplete="name"
          value={formData.parentName}
          onChange={e => onChange('parentName', e.target.value)}
          className={`form-input ${errors.parentName ? 'error' : ''}`}
          aria-invalid={!!errors.parentName}
        />
        <FieldError message={errors.parentName} />
      </div>

      {/* ── Email ────────────────────────────────────────────── */}
      <div>
        <label htmlFor="email" className="field-label">
          Email Address <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={formData.email}
          onChange={e => onChange('email', e.target.value)}
          className={`form-input ${errors.email ? 'error' : ''}`}
          aria-invalid={!!errors.email}
        />
        <FieldError message={errors.email} />
      </div>

      {/* ── Phone ────────────────────────────────────────────── */}
      <div>
        <label htmlFor="phone" className="field-label">
          Phone Number <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="+971 50 000 0000"
          autoComplete="tel"
          value={formData.phone}
          onChange={e => onChange('phone', e.target.value)}
          className={`form-input ${errors.phone ? 'error' : ''}`}
          aria-invalid={!!errors.phone}
        />
        <FieldError message={errors.phone} />
      </div>

      {/* ── Privacy notice ───────────────────────────────────── */}
      <div className="flex items-start gap-2.5 rounded-xl bg-gold-50 border border-gold-200 px-4 py-3">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gold-600 flex-shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <p className="text-xs text-gold-800 leading-relaxed">
          Your information is confidential and will only be shared with matched
          learning support providers, with your consent.
        </p>
      </div>

    </div>
  )
}
