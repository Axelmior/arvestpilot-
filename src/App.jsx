import { useState } from 'react';
import { Bell, Plus, Download } from 'lucide-react';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';

import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Button from './components/Button';

import Dashboard from './modules/Dashboard';
import SalesModule from './modules/SalesModule';
import ExpensesModule from './modules/ExpensesModule';
import TreasuryModule from './modules/TreasuryModule';
import AnalyticsModule from './modules/AnalyticsModule';
import SettingsModule from './modules/SettingsModule';

const PAGE_TITLES = {
  dashboard: { title: 'Tableau de bord', subtitle: "Vue d'ensemble de votre activité" },
  sales: { title: 'Ventes', subtitle: "Suivez votre chiffre d'affaires" },
  expenses: { title: 'Charges', subtitle: 'Gérez vos dépenses professionnelles' },
  treasury: { title: 'Trésorerie', subtitle: 'Pilotez votre flux de trésorerie' },
  analytics: {
    title: 'Analyses',
    subtitle: 'Indicateurs intelligents et recommandations',
  },
  settings: {
    title: 'Paramètres',
    subtitle: 'Configurez votre compte et votre entreprise',
  },
};

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'login' | 'app'
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Landing page
  if (view === 'landing') {
    return (
      <LandingPage onLogin={() => setView('login')} onDemo={() => setView('login')} />
    );
  }

  // Login page
  if (view === 'login') {
    return (
      <LoginPage
        onLogin={(u) => {
          setUser(u);
          setView('app');
        }}
        onBack={() => setView('landing')}
      />
    );
  }

  // Application
  const { title, subtitle } = PAGE_TITLES[currentPage];

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      <Sidebar
        current={currentPage}
        onNavigate={setCurrentPage}
        user={user}
        onLogout={() => {
          setUser(null);
          setView('landing');
        }}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto p-6 md:p-8">
          <TopBar
            title={title}
            subtitle={subtitle}
            onMenuClick={() => setMobileOpen(true)}
            actions={
              <>
                {currentPage === 'dashboard' && (
                  <>
                    <Button
                      variant="secondary"
                      size="md"
                      icon={Download}
                      className="hidden sm:inline-flex"
                    >
                      Exporter PDF
                    </Button>
                    <Button variant="primary" size="md" icon={Plus}>
                      Ajouter
                    </Button>
                  </>
                )}
                <button className="relative p-2 text-neutral-600 hover:text-neutral-900 rounded-lg hover:bg-white">
                  <Bell className="w-5 h-5" />
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                    style={{ background: '#C6A75E' }}
                  />
                </button>
              </>
            }
          />

          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'sales' && <SalesModule />}
          {currentPage === 'expenses' && <ExpensesModule />}
          {currentPage === 'treasury' && <TreasuryModule />}
          {currentPage === 'analytics' && <AnalyticsModule />}
          {currentPage === 'settings' && <SettingsModule user={user} />}
        </div>
      </main>
    </div>
  );
}
