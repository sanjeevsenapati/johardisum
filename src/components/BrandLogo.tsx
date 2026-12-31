interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Original emblem for JOHARDISUM DEVELOPMENT OF ODISHA:
 * Rising sun (hope & new dawn), three united community figures (unity & youth),
 * uplifting arc/hands (empowerment & justice), and forest-green shield ring (growth & environment).
 * Contains no government emblems.
 */
export function BrandLogo({ className = '', size = 44 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JOHARDISUM DEVELOPMENT OF ODISHA Logo"
      role="img"
    >
      <circle cx="32" cy="32" r="30" fill="#14532d" stroke="#c89b3c" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="26" stroke="#166534" strokeWidth="1" strokeDasharray="3 2" />

      {/* Rising Sun */}
      <circle cx="32" cy="23" r="5.5" fill="#f59e0b" />
      <path
        d="M32 13V15.5M23.5 16.5L25.2 18.2M40.5 16.5L38.8 18.2M19.5 23H22M42 23H44.5"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Horizon & Community Figures */}
      <path
        d="M15 36C18.5 28 45.5 28 49 36"
        stroke="#ea580c"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="31" r="2.8" fill="#ffffff" />
      <circle cx="32" cy="29.5" r="3.2" fill="#ffffff" />
      <circle cx="41.5" cy="31" r="2.8" fill="#ffffff" />

      {/* Uplifting Hands / Unity Arc */}
      <path
        d="M16 42.5C22.5 49 41.5 49 48 42.5"
        stroke="#c89b3c"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M23 42L32 34.5L41 42"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
