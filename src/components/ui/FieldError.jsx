/**
 * components/ui/FieldError.jsx
 * Inline validation error message with icon.
 */

/**
 * @param {{ message: string | undefined }} props
 */
export default function FieldError({ message }) {
  if (!message) return null

  return (
    <p className="field-error-msg" role="alert" aria-live="polite">
      {/* Warning icon */}
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M8 5v3.5M8 10.5v.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      {message}
    </p>
  )
}
