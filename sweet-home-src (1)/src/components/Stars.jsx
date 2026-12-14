export default function Stars({ value = 0, onChange }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) =>
        onChange ? (
          <button type="button" key={n} className={n <= value ? 'on' : ''} onClick={() => onChange(n)}>
            ★
          </button>
        ) : (
          <span key={n} className={n <= Math.round(value) ? 'on' : ''}>★</span>
        )
      )}
    </span>
  )
}
