// Simple placeholder figures — abstract geometric shapes standing in for
// real card imagery.
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const figures = {
  spark: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <path d="M24 6v10M24 32v10M6 24h10M32 24h10M11.3 11.3l7 7M29.7 29.7l7 7M36.7 11.3l-7 7M18.3 29.7l-7 7" />
      <circle cx="24" cy="24" r="4.5" />
    </svg>
  ),
  orbit: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <circle cx="24" cy="24" r="6" />
      <ellipse cx="24" cy="24" rx="18" ry="7.5" />
      <ellipse cx="24" cy="24" rx="18" ry="7.5" transform="rotate(60 24 24)" />
    </svg>
  ),
  layers: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <path d="M24 7 41 16 24 25 7 16Z" />
      <path d="M7 24l17 9 17-9" />
      <path d="M7 32l17 9 17-9" />
    </svg>
  ),
  wave: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <path d="M5 28c5-9 9-9 14 0s9 9 14 0 9-9 10-2" />
      <path d="M5 18c5-9 9-9 14 0s9 9 14 0 9-9 10-2" opacity="0.5" />
    </svg>
  ),
  grid: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <rect x="8" y="8" width="13" height="13" rx="3" />
      <rect x="27" y="8" width="13" height="13" rx="3" opacity="0.55" />
      <rect x="8" y="27" width="13" height="13" rx="3" opacity="0.55" />
      <rect x="27" y="27" width="13" height="13" rx="6.5" />
    </svg>
  ),
  beacon: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      <path d="M24 42V22" />
      <circle cx="24" cy="14" r="6" />
      <path d="M13 14a11 11 0 0 1 4-8.5M35 14a11 11 0 0 0-4-8.5" opacity="0.55" />
      <path d="M16 42h16" />
    </svg>
  ),
};
