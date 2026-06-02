import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[#0d6986] text-white shadow-sm hover:bg-[#0a5670]',
        destructive: 'bg-red-500 text-white shadow-sm hover:bg-red-600',
        outline: 'border-2 border-[#0d6986] bg-transparent text-[#0d6986] hover:bg-[#f0f8fb]',
        secondary: 'bg-[#f4f9fc] text-[#0a1f3c] shadow-sm hover:bg-[#e8f3f8]',
        ghost: 'hover:bg-[#f4f9fc] hover:text-[#0d6986]',
        link: 'text-[#0d6986] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3',
        lg: 'h-10 rounded-md px-6',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
