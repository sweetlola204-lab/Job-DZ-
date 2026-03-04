import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Bookmark, 
  ChevronRight, 
  TrendingUp,
  Laptop,
  BookOpen,
  Activity,
  HardHat,
  ShoppingCart,
  Truck,
  Palette,
  Megaphone,
  Scale,
  Utensils,
  Car,
  Beaker,
  Wrench,
  Factory,
  BarChart3,
  Coffee,
  Video,
  ShieldCheck,
  Headphones,
  Globe,
  GraduationCap,
  MoreHorizontal
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { MOCK_JOBS, JOB_CATEGORIES } from '../data/mockJobs';
import { Card, Button, Input, Badge } from '../components/UI';
import { supabase } from '../lib/supabase';

const IconMap: Record<string, any> = {
  Laptop,
  DollarSign,
  BookOpen,
  Activity,
  HardHat,
  ShoppingCart,
  Truck,
  Palette,
  Megaphone,
  Scale,
  Utensils,
  Car,
  Beaker,
  Wrench,
  Factory,
  BarChart3,
  Coffee,
  Video,
  ShieldCheck,
  Headphones,
  Globe,
  GraduationCap,
  MoreHorizontal
};

export default function Home() {
  const { t, role, language, user } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [applying, setApplying] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           job.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           job.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleApply = async (job: any) => {
    if (!user) {
      alert('Please login to apply for jobs');
      return;
    }

    setApplying(job.id);
    try {
      const { error } = await supabase
        .from('applications')
        .insert({
          user_id: user.id,
          job_id: job.id,
          job_title: job.title,
          company_name: job.company_name,
          status: 'Pending'
        });

      if (error) {
        if (error.code === '23505') {
          alert('You have already applied for this job.');
        } else {
          throw error;
        }
        return;
      }

      alert('Application submitted successfully!');
    } catch (error: any) {
      console.error('Error applying for job:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setApplying(null);
    }
  };

  if (role === 'employer') {
    return <EmployerHome />;
  }

  return (
    <div className="px-4 py-3 space-y-4 bg-navy-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-visible rounded-xl bg-gradient-to-br from-navy-900 to-navy-800 text-white p-4 shadow-2xl border border-white/5">
        <div className="relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[9px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-1"
          >
            Job DZ • Algeria
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-extrabold mb-3 leading-tight text-white tracking-tight"
          >
            {t('find_opportunity')}
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10 mb-4 h-[160px] md:h-[200px]"
          >
            <img 
              src="https://i.postimg.cc/bwx5ZnHz/1000028587.png" 
              alt="Hero"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-navy-900/10" />
          </motion.div>
        </div>

        {/* Search Bar - Positioned with proper spacing */}
        <div className="relative z-20 -mb-10 mt-1">
          <div className="bg-slate-100 rounded-xl shadow-2xl p-1 flex items-center gap-2 border border-white/20 inner-shadow">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder={t('search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 pl-10 pr-4 text-slate-900 focus:outline-none text-xs font-semibold bg-transparent"
              />
            </div>
            <Button 
              size="sm" 
              className="rounded-lg px-5 py-2 bg-brand-blue hover:bg-blue-700 font-bold text-[10px]"
              onClick={() => {
                console.log(`Searching for: ${searchQuery}`);
                // Search is already filtered via useMemo, but we can add an explicit action if needed
              }}
            >
              {t('search')}
            </Button>
          </div>
        </div>
      </section>

      <div className="h-6" />

      {/* Categories - Scrollable Pills */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">{t('categories')}</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-[10px] transition-all whitespace-nowrap border ${
              selectedCategory === 'all' 
                ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-brand-blue/20' 
                : 'bg-navy-800 text-slate-400 border-white/5 hover:border-white/10'
            }`}
          >
            All Jobs
          </button>
          {JOB_CATEGORIES.map((cat) => {
            const Icon = IconMap[cat.icon] || Briefcase;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-[10px] transition-all whitespace-nowrap border ${
                  selectedCategory === cat.id 
                    ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-brand-blue/20' 
                    : 'bg-navy-800 text-slate-400 border-white/5 hover:border-white/10'
                }`}
              >
                <Icon size={12} className={selectedCategory === cat.id ? 'text-white' : 'text-slate-500'} />
                <span>{t(cat.id)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Job List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">{t('recent_jobs')}</h2>
        </div>

        <div className="space-y-3">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="p-5 bg-navy-700 border-white/5 hover:border-white/10 transition-all group cursor-pointer active:scale-[0.98] shadow-2xl">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-[15px] bg-navy-800 border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${job.company_name}&background=random&size=128`} 
                        alt={job.company_name}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-white truncate group-hover:text-brand-blue transition-colors">{job.title}</h3>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log(`Bookmarking job: ${job.id}`);
                            alert('Job saved to bookmarks!');
                          }}
                          className="text-slate-500 hover:text-brand-blue transition-colors"
                        >
                          <Bookmark size={18} />
                        </button>
                      </div>
                      <p className="text-slate-400 text-xs font-medium mb-3">{job.company_name}</p>
                      
                      <div className="flex flex-wrap gap-y-2 gap-x-4">
                        <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                          <MapPin size={12} className="text-slate-600" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1.5 text-brand-green text-[10px] font-bold uppercase tracking-wider">
                          <DollarSign size={12} />
                          {job.salary_min?.toLocaleString()} - {job.salary_max?.toLocaleString()} DZD
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex gap-2">
                      <Badge variant="default" className="bg-white/5 text-slate-400 rounded-lg px-2 py-1 text-[9px]">
                        {job.type}
                      </Badge>
                      <Badge variant="info" className="rounded-lg px-2 py-1 text-[9px]">
                        {t(job.category)}
                      </Badge>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-brand-blue font-bold text-xs p-0 hover:bg-transparent"
                      onClick={() => handleApply(job)}
                      isLoading={applying === job.id}
                    >
                      {t('apply_now')} <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                <Search size={24} className="text-slate-600" />
              </div>
              <p className="text-slate-500 text-sm font-medium">No jobs found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function EmployerHome() {
  const { t } = useAppContext();
  
  const stats = [
    { label: 'Active Jobs', value: '12', color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Applicants', value: '148', color: 'bg-blue-50 text-blue-600' },
    { label: 'Views', value: '2.4k', color: 'bg-purple-50 text-purple-600' }
  ];

  return (
    <div className="px-4 py-6 space-y-8">
      <section className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl p-8 text-white shadow-xl">
        <h1 className="text-2xl font-bold mb-2">{t('company_dashboard')}</h1>
        <p className="text-white/60 text-sm mb-8">Manage your job listings and track applicants.</p>
        
        <div className="grid grid-cols-3 gap-3">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">{t('recent_jobs')}</h2>
        <Button 
          size="sm" 
          className="rounded-xl"
          onClick={() => {
            console.log('Employer: Post Job clicked');
            alert('Post Job feature coming soon!');
          }}
        >
          {t('post_job')}
        </Button>
      </div>

      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <Card key={i} className="p-5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Software Engineer {i}</h3>
                <p className="text-slate-400 text-xs font-medium">Posted 2 days ago</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(a => (
                  <div key={a} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${a+i}`} alt="avatar" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                  +12
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-emerald-600 font-bold"
                onClick={() => {
                  console.log(`Employer: View Applicants for job ${i} clicked`);
                  alert('View Applicants feature coming soon!');
                }}
              >
                View Applicants
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
