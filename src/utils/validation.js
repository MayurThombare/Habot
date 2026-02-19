/**
 * utils/validation.js
 * Client-side validation helpers for each form step.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[+]?[\d\s\-().]{7,20}$/

/**
 * Validate step 1 – Child Details
 * @param {object} data
 * @returns {object} errors map
 */
export function validateStep1(data) {
  const errors = {}

  const age = Number(data.childAge)
  if (!data.childAge || isNaN(age) || age < 1 || age > 18) {
    errors.childAge = 'Please enter a valid age between 1 and 18.'
  }

  if (!data.diagnosis) {
    errors.diagnosis = 'Please select a diagnosis or condition.'
  }

  if (data.diagnosis === 'other' && !data.diagnosisOther?.trim()) {
    errors.diagnosisOther = 'Please describe the condition.'
  }

  if (!data.schoolType) {
    errors.schoolType = 'Please select a school type.'
  }

  return errors
}

/**
 * Validate step 2 – Service Needs
 * @param {object} data
 * @returns {object} errors map
 */
export function validateStep2(data) {
  const errors = {}

  if (!data.supportTypes || data.supportTypes.length === 0) {
    errors.supportTypes = 'Please select at least one type of support.'
  }

  if (!data.frequency) {
    errors.frequency = 'Please select a preferred frequency.'
  }

  return errors
}

/**
 * Validate step 3 – Contact Information
 * @param {object} data
 * @returns {object} errors map
 */
export function validateStep3(data) {
  const errors = {}

  if (!data.parentName?.trim()) {
    errors.parentName = 'Parent / guardian name is required.'
  }

  if (!data.email?.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!data.phone?.trim() || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }

  return errors
}

/**
 * Returns the validator for a given step number.
 */
export function validateStep(step, data) {
  switch (step) {
    case 1: return validateStep1(data)
    case 2: return validateStep2(data)
    case 3: return validateStep3(data)
    default: return {}
  }
}
