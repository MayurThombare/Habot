/**
 * components/ui/ThankYou.jsx
 * Success screen shown after successful form submission.
 */

import { DIAGNOSIS_OPTIONS, SCHOOL_TYPE_OPTIONS, SUPPORT_TYPE_OPTIONS, FREQUENCY_OPTIONS } from '../../constants/formOptions'

/** Helper: look up a label from an options array by value */
const labelFor = (options, value) =>
  options.find(o => o.value === value)?.label ?? value

/**
 * @param {{
 *   formData: object,
 *   onReset: function,
 * }} props
 */
export default function ThankYou({ formData, onReset }) {
  const supportLabels = formData.supportTypes
    .map(v => labelFor(SUPPORT_TYPE_OPTIONS, v))
    .join(', ')

  const summaryRows = [
    { label: 'Child Age',      value: `${formData.childAge} years old` },
    {
      label: 'Diagnosis',
      value: formData.diagnosis === 'other'
        ? formData.diagnosisOther
        : labelFor(DIAGNOSIS_OPTIONS, formData.diagnosis),
    },
    { label: 'School Type',  value: labelFor(SCHOOL_TYPE_OPTIONS, formData.schoolType) },
    { label: 'Support',      value: supportLabels },
    { label: 'Frequency',    value: labelFor(FREQUENCY_OPTIONS, formData.frequency) },
    { label: 'Contact Name', value: formData.parentName },
    { label: 'Email',        value: formData.email },
    { label: 'Phone',        value: formData.phone },
  ]

  return (
    <div className="px-8 py-10 text-center">

      {/* Success icon */}
      <div className="flex justify-center mb-5">
        <div className="w-20 h-20 rounded-full bg-forest-50 flex items-center justify-center animate-pop-in text-forest-700">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="2" opacity="0.3" />
            <path
              d="M11 20l6 6 12-12"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <h2 className="font-display text-3xl text-forest-900 mb-2">
        Request Submitted!
      </h2>
      <p className="text-sm text-gray-500 mb-8 max-w-xs mx-auto leading-relaxed">
        Thank you, <span className="font-semibold text-gray-700">{formData.parentName}</span>.
        We'll be in touch at{' '}
        <span className="font-semibold text-gray-700">{formData.email}</span>{' '}
        within 1–2 business days.
      </p>

      {/* Summary card */}
      <div className="text-left bg-[#f9f6f2] border border-[#e8e1d8] rounded-2xl p-5 mb-8">
        <h3 className="text-[10px] uppercase tracking-widest font-semibold text-gray-400 mb-3">
          Submission Summary
        </h3>
        <dl className="space-y-2.5">
          {summaryRows.map(row => (
            <div key={row.label} className="flex justify-between gap-4 text-sm border-b border-[#ece5db] pb-2 last:border-0 last:pb-0">
              <dt className="text-gray-400 flex-shrink-0">{row.label}</dt>
              <dd className="text-gray-800 font-medium text-right">{row.value || '—'}</dd>
            </div>
          ))}
        </dl>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="btn-primary mx-auto"
      >
        Submit Another Request
      </button>
    </div>
  )
}
