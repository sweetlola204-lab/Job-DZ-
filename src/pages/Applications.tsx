import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Clock, ChevronRight, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { supabase, Application } from '../lib/supabase';
import { Card, Badge } from '../components/UI';

export default function Applications() {
  const { t, user, language } = useAppContext();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const isRTL = language === 'ar';

  useEffect(() => {
    if (user) {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data as Application[]);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Accepted': return 'success';
      case 'Rejected': return 'danger';
      default: return 'warning';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-navy-700 border-t-brand-blue rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-medium">{t('loading')}</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold text-white mb-2 tracking-tight">{t('applications')}</h1>
        <p className="text-slate-400 font-medium">Track your job application status here.</p>
      </header>

      <div className="space-y-4">
        {applications.length > 0 ? (
          applications.map((app, idx) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-5 bg-navy-700 border-white/5 hover:border-white/10 transition-all shadow-2xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-800 border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${app.company_name}&background=random&size=128`} 
                        alt={app.company_name}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg leading-tight mb-1">{app.job_title}</h3>
                      <p className="text-slate-400 text-sm font-medium">{app.company_name}</p>
                    </div>
                  </div>
                  <Badge variant={getStatusColor(app.status) as any} className="rounded-lg px-3 py-1 font-bold text-[10px] uppercase tracking-wider">
                    {app.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                    <Calendar size={14} className="text-slate-600" />
                    {new Date(app.created_at).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                    <Clock size={14} className="text-slate-600" />
                    {new Date(app.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center space-y-6">
            <div className="w-20 h-20 bg-navy-800 rounded-3xl flex items-center justify-center mx-auto shadow-2xl border border-white/5">
              <Briefcase size={32} className="text-slate-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">No applications yet</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Start applying for jobs to see your applications here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
