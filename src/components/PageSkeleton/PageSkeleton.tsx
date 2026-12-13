import { forwardRef, type HTMLAttributes } from 'react';
import { Skeleton } from '../Skeleton';

export interface PageSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
}

/** A content placeholder, never an overlay. Use Skeleton directly for known data layouts. */
export const PageSkeleton = forwardRef<HTMLDivElement, PageSkeletonProps>(function PageSkeleton(
  { label = 'Loading', className, style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      aria-busy="true"
      aria-label={label}
      className={['ec-page-skeleton', 'ec-page-stack', className].filter(Boolean).join(' ')}
      style={{ padding: 'var(--ec-space-4)', gap: 'var(--ec-space-3)', ...style }}
      {...props}
    >
      <Skeleton
        radius="md"
        style={{ height: 'var(--ec-space-5)', width: '40%', maxWidth: '10rem' }}
      />
      <Skeleton
        radius="sm"
        style={{ height: 'var(--ec-font-size-xs)', width: '65%', maxWidth: '16rem' }}
      />
      <Skeleton
        radius="xl"
        style={{ height: '12rem', width: '100%', marginTop: 'var(--ec-space-2)' }}
      />
    </div>
  );
});
