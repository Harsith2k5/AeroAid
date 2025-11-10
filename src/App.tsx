import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DronesPage from './components/DronesPage';
import MissionsPage from './components/MissionsPage';
import MedicalPodsPage from './components/MedicalPodsPage';
import HospitalsPage from './components/HospitalsPage';
import AnalyticsPage from './components/AnalyticsPage';
import AboutPage from './components/AboutPage';
import SettingsPage from './components/SettingsPage';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadAlerts, setUnreadAlerts] = useState(0);

  useEffect(() => {
    if (currentView === 'dashboard') {
      fetchUnreadAlerts();
      const interval = setInterval(fetchUnreadAlerts, 10000);
      return () => clearInterval(interval);
    }
  }, [currentView]);

  const fetchUnreadAlerts = async () => {
    try {
      const { count } = await supabase
        .from('alerts')
        .select('*', { count: 'exact', head: true })
        .eq('read', false);

      if (count !== null) setUnreadAlerts(count);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const handleEnterDashboard = () => {
    setCurrentView('dashboard');
    setCurrentPage('dashboard');
  };

  const handleLearnMore = () => {
    setCurrentView('dashboard');
    setCurrentPage('about');
  };

  if (currentView === 'landing') {
    return (
      <LandingPage
        onEnterDashboard={handleEnterDashboard}
        onLearnMore={handleLearnMore}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'drones':
        return <DronesPage />;
      case 'missions':
        return <MissionsPage />;
      case 'pods':
        return <MedicalPodsPage />;
      case 'hospitals':
        return <HospitalsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'about':
        return <AboutPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14]">
      <Layout
        onMenuClick={() => setSidebarOpen(true)}
        notificationCount={unreadAlerts}
      >
        <div className="flex">
          <Sidebar
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          <main className="flex-1 lg:ml-64">
            {renderPage()}
          </main>
        </div>
      </Layout>
    </div>
  );
}

export default App;
