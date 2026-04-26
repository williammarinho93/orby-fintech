import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../ui/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-foreground mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-xl border-2 bg-white transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-offset-1',
            error 
              ? 'border-destructive focus:ring-destructive' 
              : 'border-[#E0E3EB] focus:border-[#2D6CDF] focus:ring-[#2D6CDF]',
            props.disabled && 'bg-[#F5F7FB] cursor-not-allowed opacity-60',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm text-destructive">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-2 text-sm text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
