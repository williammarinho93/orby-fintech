import { Link, useLocation } from 'react-router';
import { Home, PieChart, Calculator, Sparkles, User } from 'lucide-react';
import { cn } from '../ui/utils';

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Início' },
  { path: '/planning', icon: PieChart, label: 'Planejar' },
  { path: '/simulator', icon: Calculator, label: 'Simular' },
  { path: '/insights', icon: Sparkles, label: 'Insights' },
  { path: '/profile', icon: User, label: 'Perfil' }
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E0E3EB] safe-area-pb">
      <div className="max-w-[375px] mx-auto px-4 py-2">
        <div className="flex justify-around items-center">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  'flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200',
                  'min-w-[64px]',
                  isActive ? 'text-[#2D6CDF]' : 'text-[#717182] hover:text-[#2D6CDF]'
                )}
              >
                <Icon className={cn('w-6 h-6 mb-1', isActive && 'fill-current')} strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
