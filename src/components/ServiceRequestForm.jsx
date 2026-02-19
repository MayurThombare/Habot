/**
 * components/ServiceRequestForm.jsx
 * Main form component — orchestrates steps, navigation, and submission.
 */

import { useMultiStepForm }   from '../hooks/useMultiStepForm'
import ProgressBar            from './ui/ProgressBar'
import StepIndicator          from './ui/StepIndicator'
import FormNavigation         from './ui/FormNavigation'
import ThankYou               from './ui/ThankYou'
import Step1ChildDetails      from './steps/Step1ChildDetails'
import Step2ServiceNeeds      from './steps/Step2ServiceNeeds'
import Step3ContactInfo       from './steps/Step3ContactInfo'

/** Map step number → component */
const STEP_COMPONENTS = {
  1: Step1ChildDetails,
  2: Step2ServiceNeeds,
  3: Step3ContactInfo,
}

export default function ServiceRequestForm() {
  const {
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
  } = useMultiStepForm()

  const ActiveStep = STEP_COMPONENTS[step]

  return (
    <main
      className="w-full max-w-lg bg-white rounded-2xl shadow-card border border-[#e8e1d8] overflow-hidden"
      aria-label="Service request form"
    >
      {/* Top progress bar */}
      <ProgressBar percent={progress} />

      {submitted ? (
        /* ── Thank You screen ───────────────────────────────── */
        <ThankYou formData={formData} onReset={handleReset} />
      ) : (
        /* ── Multi-step form ────────────────────────────────── */
        <>
          <StepIndicator currentStep={step} />

          {/* Render active step */}
          <ActiveStep
            key={step}               /* remount on step change for animation */
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />

          <FormNavigation
            step={step}
            submitting={submitting}
            onBack={handleBack}
            onNext={handleNext}
            onSubmit={handleSubmit}
          />
        </>
      )}
    </main>
  )
}
