import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, User, ArrowRight, ChevronRight, Globe } from 'lucide-react';
import { useAppContext, Role, Language } from '../context/AppContext';
import { Button, Card } from '../components/UI';

export default function RoleSelection() {
  const { setRole, t, language, setLanguage, setOnboardingComplete } = useAppContext();
  const [step, setStep] = useState(0);

  const onboardingSteps = [
    {
      title: "Find your next opportunity",
      desc: "Connect with top employers and discover thousands of career opportunities across Algeria.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Hire the best talent",
      desc: "Post jobs and find the most qualified professionals for your company in minutes.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop",
    }
  ];

  const roles: { id: Role; title: string; desc: string; icon: any; color: string }[] = [
    { 
      id: 'seeker', 
      title: t('role_seeker'), 
      desc: 'I want to browse jobs and apply to positions.', 
      icon: User,
      color: 'bg-emerald-500'
    },
    { 
      id: 'employer', 
      title: t('role_employer'), 
      desc: 'I want to post jobs and manage applicants.', 
      icon: Briefcase,
      color: 'bg-blue-600'
    }
  ];

  const handleRoleSelect = (roleId: Role) => {
    console.log(`RoleSelection: Selected role ${roleId}`);
    setRole(roleId);
    setOnboardingComplete(true);
  };

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col text-white">
      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-20">
        <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md">
          {(['en', 'ar', 'fr'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                language === lang ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step < onboardingSteps.length ? (
          <motion.div
            key={`step-${step}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <div className="relative h-[65vh] overflow-hidden rounded-b-[40px] shadow-2xl border-b border-white/5">
              <motion.img 
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                src={onboardingSteps[step].image} 
                alt="Onboarding"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
              
              <div className="absolute bottom-12 left-8 right-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="w-14 h-14 bg-brand-blue rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-brand-blue/30">
                    <Briefcase className="text-white" size={28} />
                  </div>
                  <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tight">
                    {onboardingSteps[step].title}
                  </h1>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-medium">
                    {onboardingSteps[step].desc}
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center p-8 gap-10">
              <div className="flex gap-2 justify-center">
                {onboardingSteps.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === step ? 'w-10 bg-brand-blue' : 'w-2 bg-white/10'
                    }`}
                  />
                ))}
              </div>

              <Button 
                size="lg" 
                className="w-full py-4 rounded-2xl shadow-2xl shadow-brand-blue/20 font-bold text-lg"
                onClick={() => setStep(step + 1)}
              >
                {step === onboardingSteps.length - 1 ? 'Get Started' : 'Next'} 
                <ChevronRight className="ml-2" size={24} />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="role-selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col p-8 justify-center bg-navy-900"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gradient-to-br from-navy-900 to-navy-800 rounded-[24px] flex items-center justify-center mx-auto mb-8 shadow-2xl border border-white/5">
                <Briefcase className="text-brand-blue" size={40} />
              </div>
              <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight">{t('select_role')}</h2>
              <p className="text-slate-400 font-medium">{t('find_opportunity')}</p>
            </div>

            <div className="space-y-4">
              {roles.map((role, idx) => (
                <motion.button
                  key={role.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => handleRoleSelect(role.id)}
                  className="w-full group relative bg-navy-700 border border-white/5 p-6 rounded-[24px] text-left hover:border-brand-blue/50 hover:bg-navy-600 transition-all flex items-center gap-6 shadow-2xl"
                >
                  <div className={`w-16 h-16 ${role.id === 'seeker' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-brand-orange/10 text-brand-orange'} rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                    <role.icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">{role.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-medium">{role.desc}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-all">
                    <ArrowRight size={20} />
                  </div>
                </motion.button>
              ))}
            </div>

            <p className="text-center text-slate-500 text-[10px] mt-16 font-bold uppercase tracking-widest leading-relaxed">
              By continuing, you agree to our <br />
              <span className="text-slate-300 underline">Terms of Service</span> and <span className="text-slate-300 underline">Privacy Policy</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
