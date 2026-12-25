import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-gutter-sm rounded-sm font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer whitespace-nowrap',
  {
    variants: {
      variant: {
        primary:
          'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container focus-visible:outline-light-primary',
        accent:
          'bg-accent text-on-accent hover:bg-on-accent-container focus-visible:outline-accent',
        secondary:
          'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-light-primary',
        outlinePrimary:
          'border border-light-primary bg-transparent text-light-primary hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-light-primary',
        outlineInverse:
          'border border-light-inverse-on-surface/60 bg-transparent text-light-inverse-on-surface hover:bg-light-inverse-on-surface/10 focus-visible:outline-light-inverse-on-surface',
        icon: 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-light-primary',
        ghost:
          'text-light-primary hover:text-accent hover:bg-transparent focus-visible:outline-light-primary',
      },
      size: {
        default: 'px-6 py-3',
        sm: 'px-4 py-2.5 text-label-md',
        lg: 'px-7 py-3.5',
        xl: 'px-8 py-3.5',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
