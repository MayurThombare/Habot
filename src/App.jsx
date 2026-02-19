/**
 * App.jsx
 * Root application component.
 */

import PageHeader          from './components/layout/PageHeader'
import ServiceRequestForm  from './components/ServiceRequestForm'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-10 px-4">
      <PageHeader />
      <ServiceRequestForm />

      {/* Footer */}
      <footer className="mt-8 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Habot Connect DMCC. All rights reserved.
      </footer>
    </div>
  )
}
