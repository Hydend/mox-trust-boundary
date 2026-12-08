/**
 * Side-view walker. Limbs are separate groups so GSAP can swing them
 * around the hip / shoulder (svgOrigin). The amber backpack is the skill bag.
 */
export function Character({ height }: { height: number }) {
  return (
    <svg viewBox="0 0 80 170" style={{ height, width: (height * 80) / 170 }} className="character overflow-visible" aria-hidden="true">
      <ellipse className="shadow" cx="40" cy="165" rx="22" ry="4" fill="rgb(0 0 0 / .28)" />
      <g className="body">
        <g className="leg-b">
          <rect x="35" y="96" width="11" height="56" rx="5" fill="#262842" />
          <rect x="34" y="147" width="19" height="9" rx="4.5" fill="#15161f" />
        </g>
        <g className="arm-b">
          <rect x="37" y="60" width="9" height="40" rx="4.5" fill="#6f61df" />
          <circle cx="41.5" cy="101" r="4.5" fill="#d9a07c" />
        </g>
        <rect className="bag" x="15" y="58" width="19" height="35" rx="6" fill="#f2b84b" />
        <rect x="18" y="64" width="13" height="7" rx="3" fill="#d99a2b" />
        <g className="leg-a">
          <rect x="35" y="96" width="11" height="56" rx="5" fill="#34375a" />
          <rect x="34" y="147" width="19" height="9" rx="4.5" fill="#1d1e2b" />
        </g>
        <rect x="28" y="54" width="27" height="50" rx="11" fill="#9b8cff" />
        <rect x="30" y="54" width="6" height="40" rx="3" fill="#b3a8ff" opacity=".6" />
        <g className="head">
          <circle cx="44" cy="35" r="15" fill="#e8b48f" />
          <path d="M28.5 34c0-10 7-16.5 16-16.5 8 0 13.5 4.5 14.5 11-5-3.5-11-4-16-2.5-3 1-5 3.5-6 7l-1.5 6c-4-.5-7-2.5-7-5z" fill="#1f1a24" />
          <circle cx="51.5" cy="34" r="1.6" fill="#1f1a24" />
          <path d="M50 41.5c1.6 1 3.4 1 4.8-.3" stroke="#a5603f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="37" r="3" fill="#d9a07c" />
        </g>
        <g className="arm-a">
          <rect x="37" y="60" width="9" height="40" rx="4.5" fill="#8577f0" />
          <circle cx="41.5" cy="101" r="4.5" fill="#e8b48f" />
        </g>
      </g>
    </svg>
  )
}
