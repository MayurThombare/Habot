/**
 * components/steps/Step2ServiceNeeds.jsx
 * Step 2: support type (multi-select), frequency, specific requirements.
 */

import FieldError from '../ui/FieldError'
import { SUPPORT_TYPE_OPTIONS, FREQUENCY_OPTIONS } from '../../constants/formOptions'

/**
 * @param {{
 *   formData: object,
 *   errors: object,
 *   onChange: function,
 * }} props
 */
export default function Step2ServiceNeeds({ formData, errors, onChange }) {

  const toggleSupport = (value) => {
    const current = formData.supportTypes
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value]
    onChange('supportTypes', updated)
  }

  return (
    <div className="animate-fade-slide-in px-8 py-7 space-y-6">

      {/* Section heading */}
      <div>
        <h2 className="font-display text-2xl text-forest-900 leading-snug">
          Service Needs
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          Tell us what kind of support you're looking for.
        </p>
      </div>

      {/* ── Support Types (multi-select checkboxes) ──────────── */}
      <div>
        <p className="field-label">
          Type of Support Needed{' '}
          <span className="text-gold-600 ml-0.5">*</span>
          <span className="text-[10px] text-gray-400 normal-case font-normal ml-1">
            (select all that apply)
          </span>
        </p>
        <div
          className="grid grid-cols-2 gap-3"
          role="group"
          aria-label="Type of support needed"
        >
          {SUPPORT_TYPE_OPTIONS.map(opt => {
            const selected = formData.supportTypes.includes(opt.value)
            return (
              <label
                key={opt.value}
                className={`checkbox-card ${selected ? 'selected' : ''}`}
              >
                <input
                  type="checkbox"
                  value={opt.value}
                  checked={selected}
                  onChange={() => toggleSupport(opt.value)}
                  className="sr-only"
                />
                {/* Custom checkbox indicator */}
                <span
                  className={[
                    'w-4 h-4 rounded flex-shrink-0 flex items-center justify-center',
                    'border-2 transition-all duration-200',
                    selected
                      ? 'bg-forest-700 border-forest-700'
                      : 'bg-white border-gray-300',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  {selected && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M1.5 5l2.5 2.5 5-5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="leading-tight text-sm">{opt.label}</span>
              </label>
            )
          })}
        </div>
        <FieldError message={errors.supportTypes} />
      </div>

      {/* ── Preferred Frequency ──────────────────────────────── */}
      <div>
        <label htmlFor="frequency" className="field-label">
          Preferred Frequency <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <select
          id="frequency"
          value={formData.frequency}
          onChange={e => onChange('frequency', e.target.value)}
          className={`form-select ${errors.frequency ? 'error' : ''}`}
          aria-invalid={!!errors.frequency}
        >
          {FREQUENCY_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.frequency} />
      </div>

      {/* ── Specific Requirements (optional) ─────────────────── */}
      <div>
        <label htmlFor="requirements" className="field-label">
          Specific Requirements{' '}
          <span className="text-[10px] text-gray-400 normal-case font-normal ml-1">
            (optional)
          </span>
        </label>
        <textarea
          id="requirements"
          rows={4}
          placeholder="Any preferences, cultural considerations, scheduling constraints, or extra context…"
          value={formData.requirements}
          onChange={e => onChange('requirements', e.target.value)}
          className="form-textarea"
        />
      </div>

    </div>
  )
}
