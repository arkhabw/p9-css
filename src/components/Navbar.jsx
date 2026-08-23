import { Link, useLocation } from 'react-router-dom';
import { Compass, User, Sparkles, Heart } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Index / Menu', icon: Compass },
    { path: '/home', label: 'Profil', icon: User },
    { path: '/hobby', label: 'Eksplorasi', icon: Heart },
    { path: '/dream', label: 'Roadmap', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAFAF9]/90 border-b border-zinc-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand / Lab Indicator */}
        <Link 
          to="/" 
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-mono font-bold text-xs tracking-tight group-hover:bg-zinc-800 transition-colors">
            P9
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm tracking-tight text-zinc-900">
              Lab Web Frontend
            </span>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider -mt-0.5">
              KSM Multimedia 2026
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-zinc-900 text-white shadow-xs font-semibold'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
