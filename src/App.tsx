import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import RoleSelection from './pages/RoleSelection';
import Applications from './pages/Applications';
import PlaceholderPage from './pages/PlaceholderPage';
import Login from './pages/Login';
import Register from './pages/Register';

function AppRoutes() {
  const { role, onboardingComplete, loading, t, user } = useAppContext();

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-navy-800 border-t-brand-blue rounded-full animate-spin" />
      </div>
    );
  }

  if (!onboardingComplete) {
    return <RoleSelection />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<PlaceholderPage title={t('search')} />} />
          <Route path="/saved" element={<PlaceholderPage title={t('saved_jobs')} />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/profile/resume" element={<PlaceholderPage title={t('my_resume')} />} />
          <Route path="/profile/notifications" element={<PlaceholderPage title={t('notifications')} />} />
          
          <Route path="/dashboard" element={<PlaceholderPage title={t('dashboard')} />} />
          <Route path="/settings" element={<PlaceholderPage title={t('settings')} />} />
          <Route path="/help" element={<PlaceholderPage title={t('help')} />} />
          <Route path="/share" element={<PlaceholderPage title={t('share')} />} />
          <Route path="/about" element={<PlaceholderPage title={t('about')} />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
