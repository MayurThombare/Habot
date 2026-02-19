/**
 * components/steps/Step1ChildDetails.jsx
 * Step 1 of the service request form: child age, diagnosis, school type.
 */

import FieldError from '../ui/FieldError'
import { DIAGNOSIS_OPTIONS, SCHOOL_TYPE_OPTIONS } from '../../constants/formOptions'

/**
 * @param {{
 *   formData: object,
 *   errors: object,
 *   onChange: function,
 * }} props
 */
export default function Step1ChildDetails({ formData, errors, onChange }) {
  return (
    <div className="animate-fade-slide-in px-8 py-7 space-y-6">

      {/* Section heading */}
      <div>
        <h2 className="font-display text-2xl text-forest-900 leading-snug">
          Child Details
        </h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
          Help us understand your child so we can find the best match.
        </p>
      </div>

      {/* ── Child's Age ─────────────────────────────────────── */}
      <div>
        <label htmlFor="childAge" className="field-label">
          Child's Age <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <input
          id="childAge"
          type="number"
          min={1}
          max={18}
          placeholder="e.g. 8"
          value={formData.childAge}
          onChange={e => onChange('childAge', e.target.value)}
          className={`form-input ${errors.childAge ? 'error' : ''}`}
          aria-describedby="childAge-error"
          aria-invalid={!!errors.childAge}
        />
        <FieldError message={errors.childAge} />
      </div>

      {/* ── Diagnosis / Condition ────────────────────────────── */}
      <div>
        <label htmlFor="diagnosis" className="field-label">
          Diagnosis / Condition <span className="text-gold-600 ml-0.5">*</span>
        </label>
        <select
          id="diagnosis"
          value={formData.diagnosis}
          onChange={e => onChange('diagnosis', e.target.value)}
          className={`form-select ${errors.diagnosis ? 'error' : ''}`}
          aria-invalid={!!errors.diagnosis}
        >
          {DIAGNOSIS_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.diagnosis} />

        {/* "Other" free-text field */}
        {formData.diagnosis === 'other' && (
          <div className="mt-3">
            <label htmlFor="diagnosisOther" className="field-label">
              Please describe <span className="text-gold-600 ml-0.5">*</span>
            </label>
            <input
              id="diagnosisOther"
              type="text"
              placeholder="Describe the condition..."
              value={formData.diagnosisOther}
              onChange={e => onChange('diagnosisOther', e.target.value)}
              className={`form-input ${errors.diagnosisOther ? 'error' : ''}`}
              aria-invalid={!!errors.diagnosisOther}
            />
            <FieldError message={errors.diagnosisOther} />
          </div>
        )}
      </div>

      {/* ── School Type ──────────────────────────────────────── */}
      <div>
        <p className="field-label">
          Current School Type <span className="text-gold-600 ml-0.5">*</span>
        </p>
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-2"
          role="radiogroup"
          aria-required="true"
        >
          {SCHOOL_TYPE_OPTIONS.map(opt => {
            const selected = formData.schoolType === opt.value
            return (
              <label
                key={opt.value}
                className={`radio-card ${selected ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="schoolType"
                  value={opt.value}
                  checked={selected}
                  onChange={() => onChange('schoolType', opt.value)}
                  className="sr-only"
                />
                {/* Custom radio indicator */}
                <span
                  className={[
                    'w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all duration-200',
                    selected
                      ? 'border-forest-700 bg-forest-700 shadow-[inset_0_0_0_3px_white]'
                      : 'border-gray-300 bg-white',
                  ].join(' ')}
                  aria-hidden="true"
                />
                <span className="leading-tight">{opt.label}</span>
              </label>
            )
          })}
        </div>
        <FieldError message={errors.schoolType} />
      </div>

    </div>
  )
}
