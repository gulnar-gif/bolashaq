export default function ProgressBar({ value, max = 8, label = 'Progress' }) {
  return <div className="progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <div className="progress-fill" style={{ width: (value / max * 100) + '%' }}/>
  </div>
}
