/**
 * components/ui/FormNavigation.jsx
 * Back / Next / Submit navigation row at the bottom of the form card.
 */

import { TOTAL_STEPS } from '../../constants/formOptions'

/**
 * @param {{
 *   step: number,
 *   submitting: boolean,
 *   onBack: function,
 *   onNext: function,
 *   onSubmit: function,
 * }} props
 */
export default function FormNavigation({ step, submitting, onBack, onNext, onSubmit }) {
  const isFirst = step === 1
  const isLast  = step === TOTAL_STEPS

  return (
    <div className="flex items-center justify-between px-8 pb-8 pt-2 gap-3">

      {/* Back button – hidden on step 1 */}
      {!isFirst ? (
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary"
          aria-label="Go to previous step"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
      ) : (
        <div /> /* spacer */
      )}

      {/* Step counter */}
      <span className="text-xs text-gray-400 font-medium tabular-nums">
        Step {step} / {TOTAL_STEPS}
      </span>

      {/* Next / Submit */}
      {!isLast ? (
        <button
          type="button"
          onClick={onNext}
          className="btn-primary"
          aria-label="Go to next step"
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="btn-primary"
          aria-label="Submit form"
          aria-busy={submitting}
        >
          {submitting ? (
            <>
              <span
                className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
                aria-hidden="true"
              />
              Submitting…
            </>
          ) : (
            <>
              Submit Request
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
      )}
    </div>
  )
}
