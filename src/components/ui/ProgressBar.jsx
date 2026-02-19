/**
 * components/ui/ProgressBar.jsx
 * Thin animated progress bar at the top of the form card.
 */

/**
 * @param {{ percent: number }} props
 */
export default function ProgressBar({ percent }) {
  return (
    <div className="h-1 w-full bg-gray-100" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div
        className="h-full bg-gradient-to-r from-forest-800 to-gold-500 transition-all duration-500 ease-in-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
