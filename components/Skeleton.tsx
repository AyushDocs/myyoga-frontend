'use client';

export function Skeleton({
  className = '',
  variant = 'text',
}: {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}) {
  const baseClasses = 'animate-pulse bg-[var(--color-secondary)]';
  
  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return <div className={`${baseClasses} ${variants[variant]} ${className}`} aria-hidden="true" />;
}

export function TeacherCardSkeleton() {
  return (
    <div className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-6">
      <div className="flex items-start gap-4">
        <Skeleton variant="circular" className="w-16 h-16" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
          <div className="flex gap-2">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-[var(--color-border)] space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function SlotCardSkeleton() {
  return (
    <div className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-6 flex flex-col justify-between">
      <div className="space-y-2">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <Skeleton className="h-10 w-full mt-4" />
    </div>
  );
}

export function BookingCardSkeleton() {
  return (
    <div className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton variant="rectangular" className="h-8 w-20" />
      </div>
    </div>
  );
}

export default Skeleton;