import { useState } from 'react';
import { TrendingUp, Receipt, Target, Award } from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Card from '../components/Card';
import Badge from '../components/Badge';
import KPICard from '../components/KPICard';
import GlobalFilters from '../components/GlobalFilters';
import { MONTHLY_DATA, CASH_EVOLUTION, CATEGORY_DATA, TOP_CLIENTS } from '../data/mockData';
import { formatEuro } from '../utils/format';

export default function Dashboard() {
  const [filters, setFilters] = useState({
    period: 'month',
    year: '2026',
    client: 'all',
    category: 'all',
  });

  const kpis = {
    ca: 68400,
    charges: 24700,
    net: 43700,
    margin: 63.9,
  };

  return (
    <>
      <GlobalFilters filters={filters} setFilters={setFilters} />

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <KPICard
          label="Chiffre d'affaires"
          value={formatEuro(kpis.ca)}
          trend="up"
          trendValue="+12.4%"
          icon={TrendingUp}
          accent
        />
        <KPICard
          label="Charges totales"
          value={formatEuro(kpis.charges)}
          trend="up"
          trendValue="+3.2%"
          icon={Receipt}
        />
        <KPICard
          label="Résultat net"
          value={formatEuro(kpis.net)}
          trend="up"
          trendValue="+18.7%"
          icon={Target}
          accent
        />
        <KPICard
          label="Marge"
          value={`${kpis.margin}%`}
          trend="up"
          trendValue="+2.1pt"
          icon={Award}
        />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Courbe CA */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-semibold text-neutral-900">Évolution du chiffre d'affaires</h3>
              <p className="text-xs text-neutral-500 mt-0.5">7 derniers mois</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#C6A75E' }} />
                CA
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-neutral-400" />
                Charges
              </div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradCA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C6A75E" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#C6A75E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradCharges" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#737373" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#737373" stopOpacity={0} />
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
                <YAxis
                  stroke="#9ca3af"
                  fontSize={11}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e5e5e5',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v) => formatEuro(v)}
                />
                <Area
                  type="monotone"
                  dataKey="ca"
                  stroke="#C6A75E"
                  strokeWidth={2.5}
                  fill="url(#gradCA)"
                />
                <Area
                  type="monotone"
                  dataKey="charges"
                  stroke="#737373"
                  strokeWidth={2}
                  fill="url(#gradCharges)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Répartition charges */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-neutral-900">Charges par catégorie</h3>
            <p className="text-xs text-neutral-500 mt-0.5">Mois en cours</p>
          </div>
          <div className="space-y-3">
            {CATEGORY_DATA.map((cat, i) => {
              const total = CATEGORY_DATA.reduce((s, c) => s + c.value, 0);
              const pct = (cat.value / total) * 100;
              return (
                <div key={i}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-neutral-700">{cat.name}</span>
                    <span className="font-medium text-neutral-900">{formatEuro(cat.value)}</span>
                  </div>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: cat.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Top clients + Trésorerie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-semibold text-neutral-900">Top clients</h3>
              <p className="text-xs text-neutral-500 mt-0.5">Par chiffre d'affaires</p>
            </div>
            <Badge variant="gold">Top 5</Badge>
          </div>
          <div className="space-y-4">
            {TOP_CLIENTS.map((client, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-xs font-semibold text-neutral-700">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-neutral-900 truncate">
                      {client.name}
                    </span>
                    <span className="text-sm font-semibold text-neutral-900 ml-2">
                      {formatEuro(client.value)}
                    </span>
                  </div>
                  <div className="h-1 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${client.percentage}%`,
                        background: i === 0 ? '#C6A75E' : '#525252',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-semibold text-neutral-900">Évolution de la trésorerie</h3>
              <p className="text-xs text-neutral-500 mt-0.5">30 derniers jours</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-neutral-500">Solde actuel</div>
              <div className="text-lg font-semibold text-neutral-900">{formatEuro(36200)}</div>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CASH_EVOLUTION} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                  fontSize={11}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#9ca3af"
                  fontSize={11}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e5e5e5',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v) => formatEuro(v)}
                />
                <Line
                  type="monotone"
                  dataKey="solde"
                  stroke="#1a1a1a"
                  strokeWidth={2.5}
                  dot={{ fill: '#C6A75E', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
}
