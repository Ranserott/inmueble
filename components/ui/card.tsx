import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  variant?: 'default' | 'outlined' | 'elevated';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, variant = 'default', children, ...props }, ref) => {
    const baseStyles = 'rounded-xl bg-white transition-all duration-200';

    const variantStyles = {
      default: 'border border-neutral-200',
      outlined: 'border-2 border-neutral-300',
      elevated: 'shadow-lg border border-neutral-100',
    };

    const hoverStyles = hover
      ? 'hover:shadow-xl hover:-translate-y-1'
      : '';

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          hoverStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };
