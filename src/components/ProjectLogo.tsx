import type { SoftwareProject } from '@/src/data/projects';

interface ProjectLogoProps {
  variant: SoftwareProject['logoVariant'] | 'noxus';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'yellow';
}

export function ProjectLogo({
  variant,
  size = 'md',
  tone = 'dark',
}: ProjectLogoProps) {
  const sizeClasses =
    size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-2xl'
        : 'w-12 h-12 rounded-xl';

  const containerClasses =
    tone === 'yellow'
      ? 'bg-[#fab327] text-[#0A0A0C] border border-neutral-950/20'
      : 'bg-[#0A0A0C] text-[#fab327] border border-neutral-950/20';

  return (
    <div
      className={`${sizeClasses} ${containerClasses} inline-flex items-center justify-center shrink-0 shadow-sm`}
      aria-hidden="true"
    >
      {variant === 'noxus' && (
        <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none">
          <path
            d="M6 25V7L16 17L26 7V25"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect x="14" y="21" width="4" height="4" fill="currentColor" />
        </svg>
      )}
      {variant === 'control' && (
        <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none">
          <rect x="6" y="17" width="4.5" height="9" rx="1" fill="currentColor" />
          <rect x="13.75" y="12" width="4.5" height="14" rx="1" fill="currentColor" />
          <rect x="21.5" y="7" width="4.5" height="19" rx="1" fill="currentColor" />
        </svg>
      )}
      {variant === 'boveda' && (
        <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none">
          <rect
            x="6.5"
            y="6.5"
            width="19"
            height="19"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="2.4" />
          <path d="M16 9V12M16 20V23M9 16H12M20 16H23" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}
      {variant === 'caja' && (
        <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none">
          <path
            d="M6 11L16 6L26 11V21L16 26L6 21V11Z"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M6 11L16 16L26 11M16 16V26" stroke="currentColor" strokeWidth="2.3" />
        </svg>
      )}
      {variant === 'flujo' && (
        <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none">
          <rect x="6" y="7" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2.3" />
          <rect x="18" y="17" width="8" height="8" rx="1.5" fill="currentColor" />
          <path
            d="M14 11H22V17"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
