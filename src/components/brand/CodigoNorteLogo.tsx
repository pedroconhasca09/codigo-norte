type CodigoNorteLogoProps = {
  variant?: 'dark' | 'light' | 'mono';
  className?: string | undefined;
  title?: string | undefined;
  decorative?: boolean;
};

const palettes = {
  dark: {
    background: '#0B1F3A',
    path: '#FFFFFF',
    arrow: '#B7E33C',
    origin: '#00A887',
  },
  light: {
    background: 'transparent',
    path: '#0B1F3A',
    arrow: '#00A887',
    origin: '#00A887',
  },
  mono: {
    background: 'transparent',
    path: 'currentColor',
    arrow: 'currentColor',
    origin: 'currentColor',
  },
} as const;

export function CodigoNorteLogo({
  variant = 'dark',
  className,
  title = 'Código Norte',
  decorative = false,
}: CodigoNorteLogoProps) {
  const palette = palettes[variant];

  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative}
      focusable={decorative ? 'false' : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      {!decorative && <title>{title}</title>}
      {palette.background !== 'transparent' && (
        <rect width="120" height="120" rx="26" fill={palette.background} />
      )}
      <path
        d="M31 93V31L81 85V29"
        fill="none"
        stroke={palette.path}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M81 10L96 31L81 26L66 31Z" fill={palette.arrow} />
      <circle cx="31" cy="93" r="8" fill={palette.origin} />
    </svg>
  );
}
