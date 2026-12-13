import { forwardRef, type HTMLAttributes } from 'react';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Omit to inherit the surrounding text size, including inside a button. */
  size?: 'sm' | 'md' | 'lg';
  /** Supply for standalone status; omit for decorative icons beside visible text. */
  label?: string;
}

const sizes = {
  sm: 'var(--ec-font-size-sm)',
  md: 'var(--ec-space-5)',
  lg: 'var(--ec-control-sm)',
};

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size, label, 'aria-label': ariaLabel = label, className, style, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={['ec-spinner', className].filter(Boolean).join(' ')}
      role={ariaLabel ? 'status' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      style={{ ...(size ? { fontSize: sizes[size] } : {}), ...style }}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" strokeOpacity="0.16" />
        <circle
          className="ec-spinner__arc"
          cx="12"
          cy="12"
          r="10"
          pathLength="100"
          strokeLinecap="round"
          strokeDasharray="56 44"
        />
      </svg>
    </span>
  );
});
