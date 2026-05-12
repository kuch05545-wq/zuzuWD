import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Gift, User } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export default function MobileLayout() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Rewards', path: '/rewards', icon: Gift },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#05070A] text-white font-sans relative select-none">
      {/* Background Glow Accents */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FF4D00] opacity-[0.08] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#1A2C42] opacity-[0.2] blur-[140px] rounded-full pointer-events-none" />

      <main className="flex-1 overflow-y-auto w-full max-w-md mx-auto relative z-10 no-scrollbar">
        <Outlet />
      </main>

      <nav className="w-full max-w-md mx-auto bg-black/40 backdrop-blur-xl border-t border-white/10 pb-safe pt-2 px-6 z-20">
        <div className="flex justify-between items-center h-14">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={cn(
                  "relative flex flex-col items-center justify-center w-16 h-full gap-1 transition-opacity",
                  !isActive && "opacity-60 hover:opacity-100"
                )}
              >
                <Icon
                  className={cn(
                    "w-6 h-6 transition-colors duration-300",
                    isActive ? "text-[#FF4D00]" : "text-white"
                  )}
                />
                <span
                  className={cn(
                    "text-[10px] uppercase tracking-widest font-semibold transition-colors duration-300",
                    isActive ? "text-[#FF4D00]" : "text-white"
                  )}
                >
                  {item.name}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -top-3 w-1.5 h-1.5 bg-[#FF4D00] rounded-full shadow-[0_0_8px_rgba(255,77,0,0.8)]"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
