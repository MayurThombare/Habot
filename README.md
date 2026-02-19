# Habot Connect – Service Request Form

> A responsive, multi-step service request form for connecting parents with learning support providers.

Built with **React 18 + Vite**, styled with **Tailwind CSS**, following industry-standard project conventions.

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation & Dev Server

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview   # preview production build locally
```

### Lint

```bash
npm run lint
```

---

## 📁 Project Structure

```
habot-connect/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── PageHeader.jsx          # Top logo + page heading
│   │   ├── steps/
│   │   │   ├── Step1ChildDetails.jsx   # Step 1: age, diagnosis, school type
│   │   │   ├── Step2ServiceNeeds.jsx   # Step 2: support type, frequency, notes
│   │   │   └── Step3ContactInfo.jsx    # Step 3: name, email, phone
│   │   ├── ui/
│   │   │   ├── FieldError.jsx          # Inline validation error message
│   │   │   ├── FormNavigation.jsx      # Back / Next / Submit buttons
│   │   │   ├── ProgressBar.jsx         # Top progress indicator bar
│   │   │   ├── StepIndicator.jsx       # Step circles + connector lines
│   │   │   └── ThankYou.jsx            # Post-submission success screen
│   │   └── ServiceRequestForm.jsx      # Orchestrator — composes all steps
│   ├── constants/
│   │   └── formOptions.js              # All dropdown/radio/checkbox data
│   ├── hooks/
│   │   └── useMultiStepForm.js         # Custom hook: state, navigation, submit
│   ├── utils/
│   │   └── validation.js               # Per-step client-side validators
│   ├── App.jsx                         # Root component
│   ├── index.css                       # Tailwind directives + custom CSS
│   └── main.jsx                        # React DOM entry point
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── .eslintrc.cjs
└── package.json
```

---

## ✅ Features

| Feature                    | Details |
|---------------------------|---------|
| **Multi-Step Form**       | 3 distinct steps with animated transitions |
| **Step 1 – Child Details** | Age (number), Diagnosis (select + other), School type (radio cards) |
| **Step 2 – Service Needs** | Support types (multi-select checkboxes), Frequency (select), Notes (textarea) |
| **Step 3 – Contact Info**  | Name, Email (with format validation), Phone |
| **Client-side Validation** | Per-step, on Next/Submit. Field-level error messages with ARIA attributes |
| **Navigation**            | Back / Continue / Submit with step counter |
| **Submission Simulation** | 1.4s simulated async call → console.log → Thank You screen with summary |
| **Responsive Design**     | Fully responsive: mobile (320px+), tablet, desktop |
| **Accessibility**         | ARIA labels, `aria-invalid`, `aria-live`, semantic HTML, `sr-only` inputs |
| **Tailwind CSS**          | All styling via Tailwind utility classes; custom CSS only in `index.css` |

---

## 🎨 Design Decisions

- **Fonts:** DM Serif Display (headings) + Sora (body) — loaded via Google Fonts
- **Color palette:** Forest green primary `#1a4a32`, gold accent `#c8941f`, warm paper background
- **Custom Tailwind tokens:** `forest-*` and `gold-*` color scales, `font-display`, `font-body`, custom animations
- **Component classes:** Reusable `.form-input`, `.btn-primary`, `.radio-card` etc. defined via `@layer components` in `index.css`

---

## 🧩 Architecture

- **`useMultiStepForm`** — single source of truth for all form state, step logic, validation calls, and submission simulation
- **`validateStep()`** — pure functions, easily unit-testable, returns error maps
- **`formOptions.js`** — all static data centralised; easy to update without touching components
- Each step component is **stateless** — receives `formData`, `errors`, and `onChange` as props

---

## 📋 Assessment Criteria Coverage

| Criterion                      | How it's addressed |
|-------------------------------|-------------------|
| Form Handling & State          | `useMultiStepForm` hook with `useState`, `useCallback` |
| Validation                    | `utils/validation.js`, per-step, per-field, ARIA-annotated |
| Multi-Step UI/UX              | `StepIndicator`, `ProgressBar`, `FormNavigation`, animations |
| Responsive Design             | Tailwind responsive classes, tested mobile → desktop |
| UI/UX Principles              | Clear labels, helper text, privacy note, success summary |
| React & Tailwind Proficiency  | Hooks, component composition, `@layer components` |
| Code Quality                  | Modular files, JSDoc comments, descriptive naming, ESLint |
# Habot
# Habot
