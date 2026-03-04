import { motion } from 'framer-motion';
import { 
  User, 
  FileText, 
  Bell, 
  MapPin, 
  Briefcase, 
  ChevronRight,
  Camera,
  LogOut,
  Settings,
  HelpCircle,
  Share2
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../components/UI';

export default function Profile() {
  const { t, profile, signOut } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    console.log('Profile: Logging out');
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Profile: Logout failed', error);
      alert('Failed to logout. Please try again.');
    }
  };

  const menuItems = [
    { id: 'edit', label: t('edit_profile'), icon: User, path: '/profile/edit' },
    { id: 'resume', label: t('my_resume'), icon: FileText, path: '/profile/resume' },
    { id: 'notifications', label: t('notifications'), icon: Bell, path: '/profile/notifications' },
    { id: 'settings', label: t('settings'), icon: Settings, path: '/settings' },
    { id: 'help', label: t('help'), icon: HelpCircle, path: '/help' },
    { id: 'share', label: t('share'), icon: Share2, path: '/share' },
  ];

  return (
    <div className="px-4 py-6 space-y-8 bg-navy-900 min-h-screen">
      {/* Profile Header */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 to-navy-800 rounded-[20px] shadow-2xl border border-white/5" />
        <div className="relative z-10 p-8 text-center">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-brand-blue/20 p-1 bg-navy-800 shadow-2xl">
              <img 
                src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${profile?.full_name || 'JD'}&background=random&size=256`} 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover opacity-90"
              />
            </div>
            <button 
              onClick={() => navigate('/profile/edit')}
              className="absolute bottom-0 right-0 p-2.5 bg-brand-blue rounded-full border-4 border-navy-900 text-white shadow-lg hover:scale-110 transition-transform"
            >
              <Camera size={18} />
            </button>
          </div>
          
          <h1 className="text-2xl font-extrabold text-white mb-1">{profile?.full_name || 'John Doe'}</h1>
          <p className="text-slate-400 text-sm font-medium mb-6 uppercase tracking-widest">
            {profile?.role === 'employer' ? t('role_employer') : t('role_seeker')}
          </p>
          
          <div className="flex items-center justify-center">
            <div className="px-6 py-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="text-left">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">Profile Strength</p>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 bg-navy-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      className="h-full bg-brand-blue shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                    />
                  </div>
                  <span className="text-white font-bold text-xs">75%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Options */}
      <section className="space-y-3">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 px-1">Account Settings</h2>
        {menuItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card 
              onClick={() => navigate(item.path)}
              className="p-1 bg-navy-700 border-white/5 hover:border-white/10 transition-all group cursor-pointer active:scale-[0.98] shadow-2xl"
            >
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-navy-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-all">
                    <item.icon size={22} />
                  </div>
                  <span className="font-bold text-slate-300 group-hover:text-white transition-colors text-sm">{item.label}</span>
                </div>
                <ChevronRight size={20} className="text-slate-600 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Logout Button */}
      <Button 
        variant="outline"
        onClick={handleLogout}
        className="w-full py-4 rounded-2xl border-red-500/20 text-red-400 hover:bg-red-500/5 hover:border-red-500/40 font-bold"
      >
        <LogOut size={20} className="mr-2" />
        {t('logout')}
      </Button>
    </div>
  );
}
