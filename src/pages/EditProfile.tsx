import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  ArrowLeft, 
  Save, 
  Plus, 
  X, 
  Globe, 
  MapPin, 
  Building2, 
  Briefcase,
  Mail,
  Phone,
  ChevronLeft,
  User as UserIcon
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input } from '../components/UI';
import { supabase } from '../lib/supabase';

export default function EditProfile() {
  const { t, profile, user, language, refreshProfile } = useAppContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>(profile?.skills || []);
  const [skillInput, setSkillInput] = useState('');

  const isRTL = language === 'ar';

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    
    const updates = {
      full_name: formData.get('full_name') as string,
      phone: formData.get('phone') as string,
      city: formData.get('city') as string,
      bio: formData.get('bio') as string,
      skills: skills,
      updated_at: new Date().toISOString(),
    };

    try {
      console.log('EditProfile: Saving profile updates...');
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;
      console.log('EditProfile: Success');
      await refreshProfile();
      navigate('/profile');
    } catch (error) {
      console.error('EditProfile: Failed', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 space-y-8 bg-navy-900 min-h-screen">
      <header className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/5 rounded-full transition-colors"
        >
          {isRTL ? <ChevronLeft size={24} className="rotate-180 text-slate-400" /> : <ChevronLeft size={24} className="text-slate-400" />}
        </button>
        <h1 className="text-xl font-extrabold text-white">{t('edit_profile')}</h1>
      </header>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Avatar Upload */}
        <section className="flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-brand-blue/20 p-1 bg-navy-800 overflow-hidden shadow-2xl">
              <img 
                src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${profile?.full_name || 'JD'}&background=random&size=256`} 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover opacity-90"
              />
            </div>
            <label className="absolute inset-0 flex items-center justify-center bg-navy-900/60 opacity-0 group-hover:opacity-100 rounded-full cursor-pointer transition-opacity">
              <Camera className="text-white" size={32} />
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>
          <p className="text-slate-500 text-[10px] mt-4 font-bold uppercase tracking-[0.2em]">Change Photo</p>
        </section>

        {/* Basic Info */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <UserIcon size={14} />
            Basic Information
          </div>

          <Card className="p-6 space-y-6 bg-navy-700 border-white/5 shadow-2xl">
            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-1">{t('full_name')}</label>
              <Input 
                name="full_name"
                defaultValue={profile?.full_name}
                required
                placeholder="Enter your full name"
                className="bg-navy-800 border-white/5 text-white placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-1">{t('phone')}</label>
              <Input 
                name="phone"
                defaultValue={profile?.phone}
                placeholder="+213 5XX XX XX XX"
                className="bg-navy-800 border-white/5 text-white placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-1">{t('city')}</label>
              <Input 
                name="city"
                defaultValue={profile?.city}
                placeholder="e.g. Algiers"
                className="bg-navy-800 border-white/5 text-white placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-1">{t('bio')}</label>
              <textarea 
                name="bio"
                defaultValue={profile?.bio}
                rows={4}
                placeholder="Tell us about yourself..."
                className="w-full px-4 py-3 bg-navy-800 border border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all text-white placeholder:text-slate-600 resize-none text-sm font-medium"
              />
            </div>
          </Card>
        </section>

        {/* Skills */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <Plus size={14} />
            {t('skills')}
          </div>
          
          <Card className="p-6 space-y-6 bg-navy-700 border-white/5 shadow-2xl">
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <motion.span 
                  layout
                  key={skill} 
                  className="flex items-center gap-2 bg-brand-blue/10 text-brand-blue px-4 py-2 rounded-xl font-bold text-[10px] border border-brand-blue/20 uppercase tracking-wider"
                >
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500 transition-colors">
                    <X size={14} />
                  </button>
                </motion.span>
              ))}
            </div>

            <div className="flex gap-2">
              <Input 
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="Add a skill (e.g. React)"
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill(e)}
                className="bg-navy-800 border-white/5 text-white placeholder:text-slate-600"
              />
              <Button 
                type="button"
                onClick={handleAddSkill}
                className="rounded-2xl shrink-0 bg-brand-blue"
              >
                <Plus size={24} />
              </Button>
            </div>
          </Card>
        </section>

        <div className="flex gap-4 pt-4">
          <Button 
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="flex-1 py-4 rounded-2xl border-white/10 text-slate-400 hover:bg-white/5"
          >
            {t('cancel')}
          </Button>
          <Button 
            type="submit"
            isLoading={loading}
            className="flex-[2] py-4 rounded-2xl shadow-2xl shadow-brand-blue/20 bg-brand-blue"
          >
            <Save size={20} className="mr-2" />
            {t('save_changes')}
          </Button>
        </div>
      </form>
    </div>
  );
}
