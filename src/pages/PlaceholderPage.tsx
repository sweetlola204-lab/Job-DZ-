import { motion } from 'framer-motion';
import { ChevronLeft, Construction } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/UI';
import { useAppContext } from '../context/AppContext';

export default function PlaceholderPage({ title }: { title: string }) {
  const navigate = useNavigate();
  const { language } = useAppContext();
  const isRTL = language === 'ar';

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 space-y-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-emerald-50 rounded-[2rem] flex items-center justify-center shadow-xl shadow-emerald-500/5 border border-emerald-100"
      >
        <Construction size={48} className="text-emerald-600" />
      </motion.div>
      
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
        <p className="text-slate-500 max-w-xs mx-auto leading-relaxed">
          We're working hard to bring you this feature. Stay tuned for updates!
        </p>
      </div>

      <Button 
        variant="outline"
        onClick={() => navigate(-1)}
        className="px-8 py-4 rounded-2xl border-slate-200 text-slate-600 font-bold"
      >
        {isRTL ? <ChevronLeft size={20} className="mr-2 rotate-180" /> : <ChevronLeft size={20} className="mr-2" />}
        Go Back
      </Button>
    </div>
  );
}
