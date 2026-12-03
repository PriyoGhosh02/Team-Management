import React from 'react';
import { cn } from '@/lib/utils';

export function WorkSphereMark({
  className,
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims =
    size === 'sm' ? 'h-7 w-7 rounded-md' : size === 'lg' ? 'h-9 w-9 rounded-lg' : 'h-8 w-8 rounded-lg';

  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center bg-primary text-primary-foreground shadow-subtle',
        dims,
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path
          d="M4.5 7.5L8.5 17L12 9.5L15.5 17L19.5 7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

