interface IllustrationProps {
  variant:
    | 'hero'
    | 'community'
    | 'sports'
    | 'welfare'
    | 'culture'
    | 'rights'
    | 'meeting'
    | 'awareness';
  className?: string;
}

const PALETTES: Record<
  IllustrationProps['variant'],
  { bg1: string; bg2: string; accent: string; soft: string }
> = {
  hero: { bg1: '#14532d', bg2: '#052e16', accent: '#ea580c', soft: '#c89b3c' },
  community: { bg1: '#166534', bg2: '#14532d', accent: '#f59e0b', soft: '#bbf7d0' },
  sports: { bg1: '#9a3412', bg2: '#7c2d12', accent: '#f59e0b', soft: '#fed7aa' },
  welfare: { bg1: '#0f766e', bg2: '#134e4a', accent: '#ea580c', soft: '#99f6e4' },
  culture: { bg1: '#9f1239', bg2: '#881337', accent: '#f59e0b', soft: '#fecdd3' },
  rights: { bg1: '#1e293b', bg2: '#0f172a', accent: '#c89b3c', soft: '#cbd5e1' },
  meeting: { bg1: '#334155', bg2: '#1e293b', accent: '#ea580c', soft: '#e2e8f0' },
  awareness: { bg1: '#115e59', bg2: '#134e4a', accent: '#fbbf24', soft: '#ccfbf1' },
};

export function SceneIllustration({ variant, className = '' }: IllustrationProps) {
  const p = PALETTES[variant];
  const gradId = `grad-${variant}`;

  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
      </defs>

      <rect width="480" height="320" rx="20" fill={`url(#${gradId})`} />

      {/* Decorative Odisha-inspired geometric border arcs */}
      <circle cx="420" cy="60" r="90" fill={p.accent} fillOpacity="0.16" />
      <circle cx="70" cy="270" r="110" fill={p.soft} fillOpacity="0.09" />
      <path
        d="M0 245 Q120 205 240 240 T480 225 L480 320 L0 320 Z"
        fill="#000000"
        fillOpacity="0.18"
      />
      <path
        d="M0 268 Q140 238 280 265 T480 255 L480 320 L0 320 Z"
        fill={p.accent}
        fillOpacity="0.22"
      />

      {/* Rising sun */}
      <circle cx="240" cy="115" r="38" fill={p.accent} fillOpacity="0.9" />
      <circle cx="240" cy="115" r="52" stroke={p.soft} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" />

      {/* Community silhouettes */}
      <circle cx="170" cy="175" r="16" fill="#ffffff" fillOpacity="0.92" />
      <path d="M142 232 C142 204, 198 204, 198 232" fill="#ffffff" fillOpacity="0.88" />

      <circle cx="240" cy="162" r="20" fill="#ffffff" />
      <path d="M204 232 C204 196, 276 196, 276 232" fill="#ffffff" />

      <circle cx="310" cy="175" r="16" fill="#ffffff" fillOpacity="0.92" />
      <path d="M282 232 C282 204, 338 204, 338 232" fill="#ffffff" fillOpacity="0.88" />

      {/* Subtle gold horizon line */}
      <path d="M90 232 H390" stroke={p.soft} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}
