import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Search, 
  Bookmark, 
  Briefcase, 
  User, 
  Menu, 
  Bell, 
  Globe
} from 'lucide-react';
import Drawer from './Drawer';
import { useAppContext } from '../context/AppContext';

export default function Layout() {
  const { t, language, setLanguage, user, profile } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isRTL = language === 'ar';

  const navItems = [
    { icon: Home, label: t('home'), path: '/' },
    { icon: Search, label: t('search'), path: '/search' },
    { icon: Bookmark, label: t('saved_jobs'), path: '/saved' },
    { icon: Briefcase, label: t('applications'), path: '/applications' },
    { icon: User, label: t('profile'), path: '/profile' },
  ];

  const hideBottomNav = ['/login', '/register', '/onboarding'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-navy-900 text-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-navy-900/80 backdrop-blur-md px-4 py-2 border-b border-white/5">
        <div className={`flex items-center justify-between max-w-lg mx-auto ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-1.5 hover:bg-white/5 rounded-full transition-colors"
            >
              <Menu size={22} className="text-slate-300" />
            </button>
            <img 
              src="https://i.postimg.cc/4NL6Bxf4/1000029026.png" 
              alt="Job DZ" 
              className="h-8 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
            <button 
              onClick={() => {
                console.log('Notification button clicked');
                navigate('/notifications');
              }}
              className="p-1.5 hover:bg-white/5 rounded-full transition-colors relative"
            >
              <Bell size={20} className="text-slate-300" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-orange rounded-full border border-navy-900"></span>
            </button>
            <button 
              onClick={() => {
                const nextLang = language === 'en' ? 'ar' : language === 'ar' ? 'fr' : 'en';
                console.log(`Switching language to: ${nextLang}`);
                setLanguage(nextLang);
              }}
              className="p-1.5 hover:bg-white/5 rounded-full transition-colors flex items-center gap-1"
            >
              <Globe size={18} className="text-slate-300" />
              <span className="text-[9px] font-bold uppercase text-slate-400">{language}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 overflow-x-hidden">
        <div className="max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Navigation */}
      {!hideBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-navy-900 border-t border-white/5 px-4 py-2 shadow-2xl">
          <div className="flex items-center justify-around max-w-lg mx-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    console.log(`Navigating to: ${item.path}`);
                    navigate(item.path);
                  }}
                  className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${
                    isActive ? 'text-brand-blue scale-110' : 'text-slate-500'
                  }`}
                >
                  <item.icon size={isActive ? 24 : 22} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-indicator"
                      className="w-1 h-1 bg-brand-blue rounded-full mt-0.5"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Drawer */}
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}
