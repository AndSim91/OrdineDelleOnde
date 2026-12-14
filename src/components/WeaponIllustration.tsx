import { useId } from 'react'

const ARTWORK = {
  long: { light: 'M53 0H238', transform: undefined },
  dual: { light: 'M43 0H166', transform: 'scale(.8 1)' },
  staff: { light: 'M8 0H98 M150 0H240', transform: 'translate(93)' },
} as const

export function WeaponIllustration({ variant }: { variant: keyof typeof ARTWORK }) {
  const id = useId()
  const { light, transform } = ARTWORK[variant]

  return (
    <svg className="weapon-illustration" viewBox="0 0 248 84" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#111214" />
          <stop offset=".18" stopColor="#697078" />
          <stop offset=".35" stopColor="#e9ebed" />
          <stop offset=".52" stopColor="#858a90" />
          <stop offset=".8" stopColor="#25272a" />
          <stop offset="1" stopColor="#08090a" />
        </linearGradient>
        <g id={`${id}-art`}>
          <g strokeLinecap="round">
            <path d={light} stroke="var(--orange)" strokeWidth="8" style={{ filter: 'blur(4px)' }} />
            <path d={light} stroke="var(--orange)" strokeWidth="7" />
            <path d={light} stroke="#fff9ee" strokeWidth="3.5" />
          </g>
          <g transform={transform}>
            <rect x="7" y="-6" width="48" height="12" rx="3" fill={`url(#${id})`} />
            <path d="M17 0H43" stroke="#111214" strokeWidth="9" />
            <path d="M18 -2H42" stroke="#73777d" strokeWidth="1.5" />
            <path d="M10 0H14 M46 0H49" stroke="#111214" strokeWidth="13" />
            <path d="M50 0H52" stroke="var(--orange)" strokeWidth="12" />
          </g>
        </g>
      </defs>
      <g transform="rotate(-14 124 42)">
        {variant === 'dual' ? (
          <>
            <use href={`#${id}-art`} x="24" y="29" />
            <use href={`#${id}-art`} x="49" y="55" />
          </>
        ) : (
          <use href={`#${id}-art`} y="42" />
        )}
      </g>
    </svg>
  )
}
