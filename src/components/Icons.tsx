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
          <path
            fill="currentColor"
            stroke="none"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        ) : null}
      </g>
    </svg>
  )
}
