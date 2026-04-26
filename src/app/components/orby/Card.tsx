import { ReactNode } from 'react';
import { cn } from '../ui/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className, padding = 'md' }: CardProps) {
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div className={cn(
      'bg-white rounded-2xl shadow-sm border border-[#E0E3EB]',
      paddingStyles[padding],
      className
    )}>
      {children}
    </div>
  );
}
