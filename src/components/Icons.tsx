import type { SVGProps } from 'react'

export type IconName =
  | 'arrow'
  | 'calendar'
  | 'chevron'
  | 'close'
  | 'document'
  | 'external'
  | 'instagram'
  | 'mail'
  | 'map'
  | 'menu'
  | 'people'
  | 'saber'
  | 'whatsapp'

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
}

export function Icon({ name, ...props }: IconProps) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.8,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...common}>
        {name === 'arrow' ? (
          <>
            <path d="M4 12h15" />
            <path d="m14 6 6 6-6 6" />
          </>
        ) : null}
        {name === 'calendar' ? (
          <>
            <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
            <path d="M8 3.5v4M16 3.5v4M3.5 10h17" />
          </>
        ) : null}
        {name === 'chevron' ? <path d="m9 5 7 7-7 7" /> : null}
        {name === 'close' ? (
          <>
            <path d="m5 5 14 14" />
            <path d="M19 5 5 19" />
          </>
        ) : null}
        {name === 'document' ? (
          <>
            <path d="M6 2.8h8l4 4V21H6z" />
            <path d="M14 3v4h4M9 12h6M9 16h6" />
          </>
        ) : null}
        {name === 'external' ? (
          <>
            <path d="M13 5h6v6M19 5l-9 9" />
            <path d="M18 14v5H5V6h5" />
          </>
        ) : null}
        {name === 'instagram' ? (
          <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.5 6.5h.01" />
          </>
        ) : null}
        {name === 'mail' ? (
          <>
            <rect x="2.5" y="5" width="19" height="14" rx="2" />
            <path d="m3.5 7 8.5 6 8.5-6" />
          </>
        ) : null}
        {name === 'map' ? (
          <>
            <path d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </>
        ) : null}
        {name === 'menu' ? (
          <>
            <path d="M4 6h16M4 12h16M4 18h16" />
          </>
        ) : null}
        {name === 'people' ? (
          <>
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 20v-2.2c0-3 2.5-5.3 5.5-5.3s5.5 2.3 5.5 5.3V20" />
            <path d="M15.5 5.5a3 3 0 0 1 0 5.8M16.8 13.5c2.2.7 3.7 2.5 3.7 4.7V20" />
          </>
        ) : null}
        {name === 'saber' ? (
          <>
            <path d="m6.2 18.2 2.2 2.2" />
            <path d="m8 16.4 2.2 2.2" />
            <path d="m9.7 14.7 2.2 2.2" />
            <path d="m5.1 17.4 2.3-2.3 3.5 3.5-2.3 2.3z" />
            <path d="m10 15.9 8.7-8.7c.9-.9.9-2.3 0-3.2s-2.3-.9-3.2 0l-8.7 8.7" />
          </>
        ) : null}
        {name === 'whatsapp' ? (
          <>
            <path d="M20.4 11.7a8.4 8.4 0 0 1-12.5 7.4L3 20.4l1.3-4.7A8.4 8.4 0 1 1 20.4 11.7Z" />
            <path d="M8.2 7.6c.3-.5.5-.5.9-.5h.4c.2 0 .4.1.5.4l.9 2.1c.1.3.1.5-.1.7l-.7.9c-.2.2-.2.4 0 .7.6 1.1 1.5 2 2.6 2.6.3.2.5.2.7 0l.9-1.1c.2-.2.4-.3.7-.2l2 .9c.3.1.4.3.4.6 0 .5-.2 1.4-.7 1.9-.6.6-1.5.9-2.6.7-1.3-.2-3-1-5-2.7-1.7-1.5-2.8-3.3-3.1-4.6-.3-1.2.1-2 .3-2.4Z" />
          </>
        ) : null}
      </g>
    </svg>
  )
}
