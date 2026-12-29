interface MonogramProps {
  className?: string;
  stroke?: string;
}

export function Monogram({ className = 'monogram', stroke = 'var(--text)' }: MonogramProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle
        cx="100"
        cy="100"
        r="96"
        stroke={stroke}
        strokeOpacity="0.15"
        strokeDasharray="4 6"
      />
      <circle cx="100" cy="100" r="78" stroke={stroke} strokeOpacity="0.25" />
      <text
        x="100"
        y="128"
        textAnchor="middle"
        fontSize="96"
        fill="var(--accent)"
        stroke="none"
      >
        eg
      </text>
      <circle cx="100" cy="18" r="4" fill="var(--accent)" />
    </svg>
  );
}
