import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Briefcase, ChevronLeft, User } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Button, Input, Card } from '../components/UI';
import { supabase } from '../lib/supabase';
import { useAppContext } from '../context/AppContext';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t, language, role } = useAppContext();
  const isRTL = language === 'ar';

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Register: Attempting registration for ${email}`);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      
      if (error) throw error;
      
      if (data.user) {
        console.log(`Register: User created with ID ${data.user.id}, creating profile...`);
        // Create profile in Supabase
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            full_name: fullName,
            role: role || 'seeker',
          });
          
        if (profileError) throw profileError;
        console.log('Register: Profile created successfully');
      }
      
      navigate('/');
    } catch (error: any) {
      console.error('Register: Failed', error);
      alert(error.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col p-8 text-white">
      <header className="mb-12">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/5 rounded-full transition-colors mb-8"
        >
          {isRTL ? <ChevronLeft size={24} className="rotate-180 text-slate-400" /> : <ChevronLeft size={24} className="text-slate-400" />}
        </button>
        <div className="w-16 h-16 bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl flex items-center justify-center mb-6 shadow-2xl border border-white/5">
          <Briefcase className="text-brand-blue" size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">{t('register')}</h1>
        <p className="text-slate-400 font-medium">Create an account to start your journey.</p>
      </header>

      <form onSubmit={handleRegister} className="space-y-6 flex-1">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-slate-500 text-[10px] font-bold uppercase tracking-widest ml-1">{t('full_name')}</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <Input 
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="pl-12 bg-navy-700 border-white/5 text-white placeholder:text-slate-600"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-slate-500 text-[10px] font-bold uppercase tracking-widest ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <Input 
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 bg-navy-700 border-white/5 text-white placeholder:text-slate-600"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-slate-500 text-[10px] font-bold uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <Input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 bg-navy-700 border-white/5 text-white placeholder:text-slate-600"
                required
              />
            </div>
          </div>
        </div>

        <Button 
          type="submit" 
          isLoading={loading}
          className="w-full py-4 rounded-2xl shadow-2xl shadow-brand-blue/20 bg-brand-blue font-bold"
        >
          {t('register')} <ArrowRight className="ml-2" size={20} />
        </Button>

        <p className="text-center text-slate-500 text-sm font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-blue font-bold hover:underline">
            {t('login')}
          </Link>
        </p>
      </form>
    </div>
  );
}
