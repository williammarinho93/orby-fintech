import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../ui/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', fullWidth, disabled, children, ...props }, ref) => {
    const baseStyles = 'px-6 py-3 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const variants = {
      primary: 'bg-[#2D6CDF] text-white hover:bg-[#2557B8] focus:ring-[#2D6CDF] disabled:bg-[#B8C5E0] disabled:cursor-not-allowed',
      secondary: 'bg-[#6C63FF] text-white hover:bg-[#5650D6] focus:ring-[#6C63FF] disabled:bg-[#C5C3FF] disabled:cursor-not-allowed',
      outline: 'bg-transparent border-2 border-[#E0E3EB] text-foreground hover:border-[#2D6CDF] hover:text-[#2D6CDF] focus:ring-[#2D6CDF] disabled:opacity-50 disabled:cursor-not-allowed'
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
