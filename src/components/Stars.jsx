import Icon from './Icons.jsx'
export default function Stars({ value = 0, onChange }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) =>
        onChange ? (
          <button type="button" key={n} className={n <= value ? 'on' : ''} onClick={() => onChange(n)}>
            <Icon name="star" size={26} fill={n <= value} />
          </button>
        ) : (
          <span key={n} className={n <= Math.round(value) ? 'on' : ''}><Icon name="star" size={15} fill={n <= Math.round(value)} /></span>
        )
      )}
    </span>
  )
}
