interface Props {
  size?: number
  className?: string
}

const GREEN = '#2d8b3e'

export default function HomiLogo({ size = 32, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <mask id="homi-mask">
          <rect fill="white" x="0" y="0" width="100" height="100" />
          <ellipse fill="black" cx="50" cy="65" rx="19" ry="3.5" />
        </mask>
      </defs>
      <g fill={GREEN}>
        <circle cx="50" cy="15" r="22" />
        <circle cx="28" cy="26" r="15" />
        <circle cx="72" cy="26" r="15" />
        <circle cx="11" cy="39" r="11" />
        <circle cx="89" cy="39" r="11" />
        <rect x="10" y="19" width="80" height="36" />
        <rect x="43" y="53" width="14" height="17" />
        <ellipse cx="50" cy="65" rx="31" ry="6" mask="url(#homi-mask)" />
        <polygon points="36,73 64,73 76,90 24,90" />
        <circle cx="30" cy="90" r="6" />
        <circle cx="43" cy="93" r="7" />
        <circle cx="57" cy="93" r="7" />
        <circle cx="70" cy="90" r="6" />
      </g>
    </svg>
  )
}
