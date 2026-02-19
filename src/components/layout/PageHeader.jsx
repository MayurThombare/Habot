/**
 * components/layout/PageHeader.jsx
 * Top page header with logo and headline.
 */

export default function PageHeader() {
  return (
    <header className="w-full max-w-lg text-center mb-8 px-4">

      {/* Logo mark */}
      <div className="inline-flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl bg-forest-900 flex items-center justify-center text-gold-400 flex-shrink-0">
          {/* Habot icon – stylised H with connection dots */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="5" width="3" height="14" rx="1.5" fill="currentColor" />
            <rect x="17" y="5" width="3" height="14" rx="1.5" fill="currentColor" />
            <rect x="7" y="10.5" width="10" height="3" rx="1.5" fill="currentColor" opacity="0.6" />
            <circle cx="5.5" cy="19" r="1.5" fill="currentColor" opacity="0.5" />
            <circle cx="18.5" cy="5" r="1.5" fill="currentColor" opacity="0.5" />
          </svg>
        </div>
        <div className="text-left">
          <p className="font-display text-lg text-forest-900 leading-none">Habot Connect</p>
          <p className="text-[10px] uppercase tracking-widest text-gold-600 font-semibold mt-0.5">
            Learning Support Network
          </p>
        </div>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl text-forest-900 leading-tight mb-2">
        Service Request Form
      </h1>
      <p className="text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
        Connect your child with the right learning support specialists — just a few steps away.
      </p>
    </header>
  )
}
