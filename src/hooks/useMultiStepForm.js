/**
 * hooks/useMultiStepForm.js
 * Custom hook encapsulating all multi-step form state & logic.
 */

import { useState, useCallback } from 'react'
import { validateStep } from '../utils/validation'
import { TOTAL_STEPS } from '../constants/formOptions'

/** Initial empty form state */
const INITIAL_FORM_DATA = {
  // Step 1 – Child Details
  childAge:        '',
  diagnosis:       '',
  diagnosisOther:  '',
  schoolType:      '',

  // Step 2 – Service Needs
  supportTypes:    [],
  frequency:       '',
  requirements:    '',

  // Step 3 – Contact Information
  parentName:      '',
  email:           '',
  phone:           '',
}

/**
 * @returns {{
 *   step: number,
 *   formData: object,
 *   errors: object,
 *   submitted: boolean,
 *   submitting: boolean,
 *   handleChange: function,
 *   handleNext: function,
 *   handleBack: function,
 *   handleSubmit: function,
 *   handleReset: function,
 *   progress: number,
 * }}
 */
export function useMultiStepForm() {
  const [step, setStep]           = useState(1)
  const [formData, setFormData]   = useState(INITIAL_FORM_DATA)
  const [errors, setErrors]       = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  /**
   * Update a single field in formData.
   * Clears the field's error on change.
   */
  const handleChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => {
      if (!prev[field]) return prev
      const { [field]: _removed, ...rest } = prev
      return rest
    })
  }, [])

  /** Validate current step and advance if valid. */
  const handleNext = useCallback(() => {
    const errs = validateStep(step, formData)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStep(s => Math.min(s + 1, TOTAL_STEPS))
  }, [step, formData])

  /** Go back one step, clearing errors. */
  const handleBack = useCallback(() => {
    setErrors({})
    setStep(s => Math.max(s - 1, 1))
  }, [])

  /**
   * Validate final step and simulate submission.
   * Logs data to console; displays thank-you on success.
   */
  const handleSubmit = useCallback(() => {
    const errs = validateStep(TOTAL_STEPS, formData)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSubmitting(true)

    // Simulate async API call
    setTimeout(() => {
      console.group('✅ Habot Connect – Service Request Submitted')
      console.log('Timestamp:', new Date().toISOString())
      console.log('Payload:', JSON.stringify(formData, null, 2))
      console.groupEnd()

      setSubmitting(false)
      setSubmitted(true)
    }, 1400)
  }, [formData])

  /** Reset entire form to initial state. */
  const handleReset = useCallback(() => {
    setFormData(INITIAL_FORM_DATA)
    setErrors({})
    setStep(1)
    setSubmitted(false)
    setSubmitting(false)
  }, [])

  /** Progress percentage for the progress bar (0–100). */
  const progress = submitted ? 100 : Math.round(((step - 1) / TOTAL_STEPS) * 100)

  return {
    step,
    formData,
    errors,
    submitted,
    submitting,
    handleChange,
    handleNext,
    handleBack,
    handleSubmit,
    handleReset,
    progress,
  }
}
