export const Sakura = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
  >
    <defs>
      <radialGradient id="petal" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#FFE4F2" />
        <stop offset="70%" stopColor="#FDA4AF" />
        <stop offset="100%" stopColor="#FB7185" />
      </radialGradient>

      <radialGradient id="center" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#FBBF24" />
      </radialGradient>
    </defs>

    {/* گلبرگ‌ها */}
    <ellipse cx="50" cy="22" rx="13" ry="24" fill="url(#petal)" />
    <ellipse cx="78" cy="42" rx="13" ry="24" fill="url(#petal)" transform="rotate(72 78 42)" />
    <ellipse cx="68" cy="75" rx="13" ry="24" fill="url(#petal)" transform="rotate(144 68 75)" />
    <ellipse cx="32" cy="75" rx="13" ry="24" fill="url(#petal)" transform="rotate(216 32 75)" />
    <ellipse cx="22" cy="42" rx="13" ry="24" fill="url(#petal)" transform="rotate(288 22 42)" />

    {/* مرکز گل */}
    <circle cx="50" cy="50" r="10" fill="url(#center)" />

    {/* پرچم‌ها */}
    <g stroke="#F59E0B" strokeWidth="2" strokeLinecap="round">
      <line x1="50" y1="50" x2="50" y2="35" />
      <line x1="50" y1="50" x2="61" y2="40" />
      <line x1="50" y1="50" x2="64" y2="55" />
      <line x1="50" y1="50" x2="39" y2="40" />
      <line x1="50" y1="50" x2="36" y2="55" />
    </g>

    <g fill="#FACC15">
      <circle cx="50" cy="34" r="2" />
      <circle cx="62" cy="39" r="2" />
      <circle cx="65" cy="55" r="2" />
      <circle cx="38" cy="39" r="2" />
      <circle cx="35" cy="55" r="2" />
    </g>
  </svg>
);

export const Sakura1 = ({ size = 24 }) => (
<svg width={size} height={size} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="8" fill="#FFD54F"/>
  <ellipse cx="50" cy="22" rx="11" ry="22" fill="#F9A8D4"/>
  <ellipse cx="78" cy="42" rx="11" ry="22" fill="#F9A8D4" transform="rotate(72 78 42)"/>
  <ellipse cx="68" cy="75" rx="11" ry="22" fill="#F9A8D4" transform="rotate(144 68 75)"/>
  <ellipse cx="32" cy="75" rx="11" ry="22" fill="#F9A8D4" transform="rotate(216 32 75)"/>
  <ellipse cx="22" cy="42" rx="11" ry="22" fill="#F9A8D4" transform="rotate(288 22 42)"/>
</svg>
);

export const Flower2 = ({ size = 24 }) => (
<svg width={size} height={size} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="9" fill="#FACC15"/>
  <ellipse cx="50" cy="23" rx="12" ry="24" fill="#fff"/>
  <ellipse cx="77" cy="50" rx="24" ry="12" fill="#fff"/>
  <ellipse cx="50" cy="77" rx="12" ry="24" fill="#fff"/>
  <ellipse cx="23" cy="50" rx="24" ry="12" fill="#fff"/>
</svg>
);

export const Daisy = ({ size = 24 }) => (
<svg width={size} height={size} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="11" fill="#FBBF24"/>

  {Array.from({ length: 12 }).map((_, i) => (
    <ellipse
      key={i}
      cx="50"
      cy="20"
      rx="7"
      ry="18"
      fill="white"
      transform={`rotate(${i * 30} 50 50)`}
    />
  ))}
</svg>
);

export const Blossom = ({ size = 24 }) => (
<svg width={size} height={size} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="8" fill="#FDE68A"/>

  {Array.from({ length: 5 }).map((_, i) => (
    <ellipse
      key={i}
      cx="50"
      cy="24"
      rx="13"
      ry="23"
      fill="#C084FC"
      transform={`rotate(${i * 72} 50 50)`}
    />
  ))}
</svg>
);