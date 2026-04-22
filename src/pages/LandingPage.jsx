import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  LayoutDashboard,
  TrendingUp,
  Receipt,
  Wallet,
  BarChart3,
  FileSpreadsheet,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import Button from '../components/Button';
import Card from '../components/Card';
import { MONTHLY_DATA } from '../data/mockData';

export default function LandingPage() {
  const navigate = useNavigate();
  const onLogin = () => navigate('/login');
  const onDemo = () => navigate('/signup');
  return (
    <div className="min-h-screen bg-neutral-50 relative overflow-hidden">
      {/* Décoration de fond */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #C6A75E 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #1a1a1a 0%, transparent 70%)' }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-neutral-200/50 bg-white/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size="md" />
          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-600">
            <a href="#features" className="hover:text-neutral-900 transition-colors">
              Fonctionnalités
            </a>
            <a href="#pricing" className="hover:text-neutral-900 transition-colors">
              Tarifs
            </a>
            <a href="#about" className="hover:text-neutral-900 transition-colors">
              À propos
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={onLogin}>
              Se connecter
            </Button>
            <Button variant="primary" size="md" onClick={onDemo}>
              Demander une démo
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-xs text-neutral-600 mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#C6A75E' }} />
            Nouveau · Pilotage financier simplifié
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-neutral-900 leading-[1.05] mb-8">
            Visualisez en quelques secondes
            <br />
            <span className="relative inline-block">
              <span
                style={{
                  background: 'linear-gradient(135deg, #C6A75E 0%, #B8963F 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                où vous gagnez
              </span>
            </span>{' '}
            et perdez de l'argent.
          </h1>
          <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl mb-10">
            Arvest Pilot aide les dirigeants à suivre leur chiffre d'affaires, leurs charges et
            leur rentabilité avec un outil simple et clair.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="gold" size="lg" icon={ArrowRight} onClick={onDemo}>
              Demander une démo
            </Button>
            <Button variant="secondary" size="lg" onClick={onLogin}>
              Se connecter
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8 text-sm text-neutral-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" style={{ color: '#C6A75E' }} />
              Sans engagement
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" style={{ color: '#C6A75E' }} />
              Données sécurisées
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" style={{ color: '#C6A75E' }} />
              Support dédié
            </div>
          </div>
        </div>

        {/* Aperçu dashboard */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 -top-10 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
          <Card className="relative overflow-hidden shadow-2xl border-neutral-200">
            <div className="bg-neutral-50 border-b border-neutral-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 text-center text-xs text-neutral-500">app.arvestpilot.com</div>
            </div>
            <div className="p-4 sm:p-8 bg-gradient-to-br from-neutral-50 to-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
                {[
                  { label: "Chiffre d'affaires", value: '68 400 €', trend: '+12.4%', color: '#10b981' },
                  { label: 'Charges', value: '24 700 €', trend: '+3.2%', color: '#f59e0b' },
                  { label: 'Résultat net', value: '43 700 €', trend: '+18.7%', color: '#10b981' },
                  { label: 'Marge', value: '63.9%', trend: '+2.1pt', color: '#C6A75E' },
                ].map((kpi, i) => (
                  <div key={i} className="bg-white p-3 md:p-4 rounded-lg border border-neutral-200">
                    <div className="text-xs text-neutral-500 mb-1">{kpi.label}</div>
                    <div className="text-lg md:text-xl font-semibold text-neutral-900">
                      {kpi.value}
                    </div>
                    <div className="text-xs mt-1" style={{ color: kpi.color }}>
                      {kpi.trend}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-lg border border-neutral-200 p-4 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MONTHLY_DATA}>
                    <defs>
                      <linearGradient id="gradPreview" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C6A75E" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#C6A75E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis
                      dataKey="month"
                      stroke="#9ca3af"
                      fontSize={11}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis stroke="#9ca3af" fontSize={11} axisLine={false} tickLine={false} />
                    <Area
                      type="monotone"
                      dataKey="ca"
                      stroke="#C6A75E"
                      strokeWidth={2}
                      fill="url(#gradPreview)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section
        id="features"
        className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-neutral-200/50"
      >
        <div className="max-w-2xl mb-16">
          <div
            className="text-xs uppercase tracking-widest text-neutral-500 mb-3"
            style={{ letterSpacing: '0.15em' }}
          >
            Fonctionnalités
          </div>
          <h2 className="text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            Tout votre pilotage financier au même endroit
          </h2>
          <p className="text-lg text-neutral-600">
            Des indicateurs clairs, des analyses pertinentes, des décisions éclairées.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: LayoutDashboard,
              title: 'Tableau de bord',
              desc: "Vos KPI essentiels en un coup d'œil : CA, charges, résultat, marge.",
            },
            {
              icon: TrendingUp,
              title: 'Suivi des ventes',
              desc: 'Gérez clients, factures, encaissements. Filtrez, triez, exportez.',
            },
            {
              icon: Wallet,
              title: 'Trésorerie',
              desc: 'Solde actuel, prévisions 30 jours et alertes intelligentes.',
            },
            {
              icon: BarChart3,
              title: 'Analyses intelligentes',
              desc: 'Détection automatique des tendances et anomalies.',
            },
            {
              icon: Receipt,
              title: 'Gestion des charges',
              desc: 'Catégorisez vos dépenses fixes et variables simplement.',
            },
            {
              icon: FileSpreadsheet,
              title: 'Import / Export',
              desc: 'Excel, CSV, PDF. Intégration sans friction.',
            },
          ].map((f, i) => (
            <Card key={i} hover className="p-6">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ background: 'rgba(198, 167, 94, 0.1)' }}
              >
                <f.icon className="w-5 h-5" style={{ color: '#C6A75E' }} strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{f.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div
          className="relative overflow-hidden rounded-2xl p-12 md:p-16"
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 opacity-20"
            style={{ background: 'radial-gradient(circle, #C6A75E 0%, transparent 70%)' }}
          />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
              Prenez enfin le contrôle de vos finances.
            </h2>
            <p className="text-lg text-neutral-300 mb-8">
              Rejoignez des centaines de dirigeants qui pilotent sereinement leur activité avec
              Arvest Pilot.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="gold" size="lg" icon={ArrowRight} onClick={onDemo}>
                Demander une démo
              </Button>
              <button
                onClick={onLogin}
                className="px-6 py-3 text-base font-medium text-white hover:text-neutral-300 transition-colors inline-flex items-center gap-2"
              >
                Se connecter <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-neutral-200/50 bg-white/50">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <div className="text-sm text-neutral-500">
            © 2026 Arvest Pilot. Conçu pour les dirigeants exigeants.
          </div>
        </div>
      </footer>
    </div>
  );
}
