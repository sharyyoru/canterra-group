interface FourCsIconProps {
  className?: string;
}

export function FourCsIcon({ className = '' }: FourCsIconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Four interlocking Cs representing Craftsmanship, Commitment, Care, and Confidence */}
      {/* Top-left C */}
      <path
        d="M30 15 C15 15, 5 25, 5 40 C5 55, 15 65, 30 65 L30 55 C20 55, 15 48, 15 40 C15 32, 20 25, 30 25 Z"
        fillOpacity="0.9"
      />
      {/* Top-right C (mirrored) */}
      <path
        d="M70 15 C85 15, 95 25, 95 40 C95 55, 85 65, 70 65 L70 55 C80 55, 85 48, 85 40 C85 32, 80 25, 70 25 Z"
        fillOpacity="0.9"
      />
      {/* Bottom-left C */}
      <path
        d="M30 35 C15 35, 5 45, 5 60 C5 75, 15 85, 30 85 L30 75 C20 75, 15 68, 15 60 C15 52, 20 45, 30 45 Z"
        fillOpacity="0.7"
      />
      {/* Bottom-right C (mirrored) */}
      <path
        d="M70 35 C85 35, 95 45, 95 60 C95 75, 85 85, 70 85 L70 75 C80 75, 85 68, 85 60 C85 52, 80 45, 70 45 Z"
        fillOpacity="0.7"
      />
      {/* Center connecting element */}
      <circle cx="50" cy="50" r="8" fillOpacity="0.5" />
    </svg>
  );
}
