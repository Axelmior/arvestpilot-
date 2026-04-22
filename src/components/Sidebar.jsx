import {
  LayoutDashboard,
  TrendingUp,
  Receipt,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
} from 'lucide-react';
import Logo from './Logo';

export default function Sidebar({
  current,
  onNavigate,
  user,
  onLogout,
  mobileOpen,
  setMobileOpen,
}) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sales', label: 'Ventes', icon: TrendingUp },
    { id: 'expenses', label: 'Charges', icon: Receipt },
    { id: 'treasury', label: 'Trésorerie', icon: Wallet },
    { id: 'analytics', label: 'Analyses', icon: BarChart3 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  const sidebarContent = (
    <>
      <div className="p-6 border-b border-neutral-200/60">
        <Logo size="md" />
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <div
          className="text-[10px] uppercase tracking-widest text-neutral-400 px-3 py-2 font-medium"
          style={{ letterSpacing: '0.15em' }}
        >
          Navigation
        </div>
        {items.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              <item.icon className="w-4 h-4" strokeWidth={active ? 2.5 : 2} />
              <span>{item.label}</span>
              {active && (
                <div
                  className="ml-auto w-1 h-1 rounded-full"
                  style={{ background: '#C6A75E' }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-neutral-200/60">
        <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200/60">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              style={{ background: 'linear-gradient(135deg, #C6A75E 0%, #B8963F 100%)' }}
            >
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-neutral-900 truncate">{user.name}</div>
              <div className="text-xs text-neutral-500 truncate">{user.company}</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-neutral-600 hover:bg-white hover:text-neutral-900 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Déconnexion
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-neutral-200/60 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-neutral-900/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex flex-col w-72 bg-white h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
