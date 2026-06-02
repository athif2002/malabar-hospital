import * as React from 'react';
import { cn } from '../../lib/utils';

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'flex h-9 w-full rounded-md border border-gray-200 bg-[#f8fafb] px-3 py-1 text-sm text-[#0a1f3c] placeholder:text-gray-400 transition-colors outline-none',
        'focus-visible:border-[#0d6986] focus-visible:ring-2 focus-visible:ring-[#0d6986]/20',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export { Input };
