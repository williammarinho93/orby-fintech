import { ReactNode } from 'react';
import { Logo } from './Logo';
import { BottomNav } from './BottomNav';
import { cn } from '../ui/utils';

interface AppLayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export function AppLayout({ children, showNav = true }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[375px] mx-auto bg-background min-h-screen relative">
        {/* Header with Logo */}
        <header className="px-6 py-4 bg-white border-b border-[#E0E3EB]">
          <Logo />
        </header>
        
        {/* Main Content */}
        <main className={cn('px-6', showNav ? 'pb-24' : 'pb-8')}>
          {children}
        </main>
        
        {/* Bottom Navigation */}
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}