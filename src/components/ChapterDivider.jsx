// Pita transisi antar bab (§9). Setiap varian punya satu teknik scrubbed:
// sweep (T1), racing (T2), garage (T3), converge (T5).
// Pita ini tidak pernah menutupi atau menunda bacaan karena tidak memuat naskah.
export function ChapterDivider({ variant, lap, name, size = 'medium', items = [] }) {
  if (variant === 'sweep') {
    return (
      <div className={`divider divider--${size}`} data-divider="sweep" aria-hidden="true">
        <div className="divider__panel" />
        <div className="divider__inner">
          <div className="divider__marker">
            <span className="divider__lap">{lap}</span>
            <span className="divider__name">{name}</span>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'racing') {
    return (
      <div className={`divider divider--${size}`} data-divider="racing" aria-hidden="true">
        <div className="divider__line">
          <svg viewBox="0 0 1200 220" fill="none" preserveAspectRatio="xMidYMid meet">
            <path
              data-racing-line
              d="M10 170 C 160 170, 190 60, 340 60 S 520 176, 660 150 S 840 44, 980 74 S 1120 160, 1190 120"
              stroke="#CE2318"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="divider__inner">
          <div className="divider__marker">
            <span className="divider__lap">{lap}</span>
            <span className="divider__name">{name}</span>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'garage') {
    return (
      <div className={`divider divider--${size}`} data-divider="garage" aria-hidden="true">
        <div className="divider__checker" />
        <div className="divider__slats">
          {Array.from({ length: 14 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="divider__inner">
          <div className="divider__marker">
            <span className="divider__lap">{lap}</span>
            <span className="divider__name">{name}</span>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'converge') {
    return (
      <div
        className={`divider divider--converge divider--${size}`}
        data-divider="converge"
        aria-hidden="true"
      >
        <div className="divider__inner">
          <div className="divider__marker">
            {items.map((item) => (
              <span className="divider__converge-item" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return null
}
