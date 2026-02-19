/**
 * constants/formOptions.js
 * Centralised static data used across form steps.
 */

export const DIAGNOSIS_OPTIONS = [
  { value: '',                         label: '— Select a condition —' },
  { value: 'adhd',                     label: 'ADHD' },
  { value: 'autism',                   label: 'Autism Spectrum Disorder' },
  { value: 'dyslexia',                 label: 'Dyslexia' },
  { value: 'dyscalculia',              label: 'Dyscalculia' },
  { value: 'speech_language_delay',    label: 'Speech & Language Delay' },
  { value: 'anxiety',                  label: 'Anxiety Disorder' },
  { value: 'developmental_delay',      label: 'Developmental Delay' },
  { value: 'gifted',                   label: 'Gifted / Twice-Exceptional' },
  { value: 'other',                    label: 'Other (please specify)' },
]

export const SCHOOL_TYPE_OPTIONS = [
  { value: 'mainstream',   label: 'Mainstream School' },
  { value: 'special_needs', label: 'Special Needs School' },
  { value: 'homeschool',   label: 'Home School' },
  { value: 'not_enrolled', label: 'Not Yet Enrolled' },
]

export const SUPPORT_TYPE_OPTIONS = [
  { value: 'speech_therapy',       label: 'Speech Therapy' },
  { value: 'occupational_therapy', label: 'Occupational Therapy' },
  { value: 'behavioural_support',  label: 'Behavioural Support' },
  { value: 'learning_support',     label: 'Learning Support / Tutoring' },
  { value: 'counselling',          label: 'Counselling / Psychology' },
  { value: 'aba_therapy',          label: 'ABA Therapy' },
  { value: 'sensory_integration',  label: 'Sensory Integration' },
  { value: 'parent_coaching',      label: 'Parent Training & Coaching' },
]

export const FREQUENCY_OPTIONS = [
  { value: '',           label: '— Select frequency —' },
  { value: '1x_week',   label: 'Once a week' },
  { value: '2x_week',   label: 'Twice a week' },
  { value: '3-4x_week', label: '3–4 times a week' },
  { value: 'daily',     label: 'Daily' },
  { value: 'biweekly',  label: 'Bi-weekly (every 2 weeks)' },
  { value: 'flexible',  label: 'As needed / Flexible' },
]

export const TOTAL_STEPS = 3

export const STEP_LABELS = ['Child Details', 'Service Needs', 'Contact Info']
