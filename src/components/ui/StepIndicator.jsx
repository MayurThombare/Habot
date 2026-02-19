/**
 * components/ui/StepIndicator.jsx
 * Horizontal step progress indicator with labels.
 */

import { STEP_LABELS, TOTAL_STEPS } from '../../constants/formOptions'

/**
 * @param {{ currentStep: number }} props
 */
export default function StepIndicator({ currentStep }) {
  return (
    <nav aria-label="Form progress" className="px-8 pt-7 pb-1">
      <ol className="flex items-start justify-between relative">

        {/* Connector lines – rendered behind circles */}
        {STEP_LABELS.map((_, i) => {
          if (i === STEP_LABELS.length - 1) return null
          const done = i + 1 < currentStep
          return (
            <li
              key={`line-${i}`}
              aria-hidden="true"
              className={[
                'absolute top-[17px] h-0.5 transition-all duration-500',
                done ? 'bg-forest-700' : 'bg-[#e0d9cf]',
              ].join(' ')}
              style={{
                left: `calc(${(i / (TOTAL_STEPS - 1)) * 100}% + 20px)`,
                right: `calc(${100 - ((i + 1) / (TOTAL_STEPS - 1)) * 100}% + 20px)`,
              }}
            />
          )
        })}

        {/* Step nodes */}
        {STEP_LABELS.map((label, i) => {
          const num    = i + 1
          const done   = num < currentStep
          const active = num === currentStep

          return (
            <li
              key={num}
              className="flex flex-col items-center gap-2 relative z-10"
              aria-current={active ? 'step' : undefined}
            >
              {/* Circle */}
              <div
                className={[
                  'w-9 h-9 rounded-full flex items-center justify-center',
                  'border-2 text-sm font-semibold transition-all duration-300',
                  done
                    ? 'bg-forest-700 border-forest-700 text-white'
                    : active
                    ? 'bg-forest-800 border-forest-800 text-white shadow-[0_0_0_4px_rgba(26,74,50,0.12)]'
                    : 'bg-white border-[#d1cbc0] text-gray-400',
                ].join(' ')}
              >
                {done ? (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 8l3.5 3.5L13 5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span>{num}</span>
                )}
              </div>

              {/* Label */}
              <span
                className={[
                  'text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap',
                  done
                    ? 'text-forest-700'
                    : active
                    ? 'text-forest-900'
                    : 'text-gray-400',
                ].join(' ')}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
