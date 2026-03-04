import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  User, 
  LayoutDashboard, 
  Settings, 
  HelpCircle, 
  Share2, 
  Globe, 
  Info, 
  LogOut,
  X,
  Briefcase,
  Bookmark
} from 'lucide-react';
import { useAppContext, Language } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Drawer({ isOpen, onClose }: DrawerProps) {
  const { t, language, setLanguage, role, signOut, profile } = useAppContext();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'home', icon: Home, label: t('home'), path: '/' },
    { id: 'profile', icon: User, label: t('profile'), path: '/profile' },
    { id: 'saved', icon: Bookmark, label: t('saved_jobs'), path: '/saved' },
    { id: 'applications', icon: Briefcase, label: t('applications'), path: '/applications' },
    ...(role === 'employer' ? [{ id: 'dashboard', icon: LayoutDashboard, label: t('company_dashboard'), path: '/dashboard' }] : []),
    { id: 'settings', icon: Settings, label: t('settings'), path: '/settings' },
    { id: 'help', icon: HelpCircle, label: t('help'), path: '/help' },
    { id: 'share', icon: Share2, label: t('share'), path: '/share' },
    { id: 'about', icon: Info, label: t('about'), path: '/about' },
  ];

  const handleNavigation = (path: string) => {
    console.log(`Drawer: Navigating to ${path}`);
    navigate(path);
    onClose();
  };

  const handleLogout = async () => {
    console.log('Drawer: Logging out');
    try {
      await signOut();
      navigate('/login');
      onClose();
    } catch (error) {
      console.error('Drawer: Logout failed', error);
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'Français' },
  ];

  const isRTL = language === 'ar';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: isRTL ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} bottom-0 w-[80%] max-w-sm bg-white z-[60] flex flex-col shadow-2xl`}
          >
            {/* Drawer Header */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 p-6 text-white">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://i.postimg.cc/4NL6Bxf4/1000029026.png" 
                    alt="Job DZ" 
                    className="h-8 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              {profile ? (
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white/30 overflow-hidden">
                    <img 
                      src={profile.avatar_url || `https://ui-avatars.com/api/?name=${profile.full_name}&background=random`} 
                      alt={profile.full_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{profile.full_name}</h3>
                    <p className="text-white/60 text-sm">{profile.role === 'seeker' ? t('role_seeker') : t('role_employer')}</p>
                  </div>
                </div>
              ) : (
                <div className="py-2">
                  <p className="text-white/80">{t('find_opportunity')}</p>
                </div>
              )}
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.path)}
                  className="w-full flex items-center gap-4 px-4 py-3 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-2xl transition-all group"
                >
                  <item.icon size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-6 border-t border-slate-100 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-3">
                  <Globe size={14} />
                  {t('settings')}
                </div>
                <div className="flex gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        language === lang.code
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold"
              >
                <LogOut size={22} />
                <span>{t('logout')}</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
