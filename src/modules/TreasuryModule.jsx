import { Wallet, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Card from '../components/Card';
import Badge from '../components/Badge';
import KPICard from '../components/KPICard';
import { formatEuro } from '../utils/format';

export default function TreasuryModule() {
  const solde = 36200;
  const encaissements = 12400;
  const decaissements = 4100;
  const previsionJ30 = solde + 14800 - 4500;

  const forecastData = [
    { day: 'J', solde: solde },
    { day: 'J+5', solde: solde + 2800 },
    { day: 'J+10', solde: solde + 5200 },
    { day: 'J+15', solde: solde + 4100 },
    { day: 'J+20', solde: solde + 7400 },
    { day: 'J+25', solde: solde + 9200 },
    { day: 'J+30', solde: previsionJ30 },
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Card
          className="p-6 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -mr-10 -mt-10"
            style={{ background: '#C6A75E' }}
          />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(198, 167, 94, 0.2)' }}
              >
                <Wallet className="w-4 h-4" style={{ color: '#C6A75E' }} />
              </div>
              <span
                className="text-xs text-neutral-400 uppercase tracking-wider"
                style={{ letterSpacing: '0.08em' }}
              >
                Solde actuel
              </span>
            </div>
            <div className="text-3xl font-semibold text-white mb-1">{formatEuro(solde)}</div>
            <div className="text-xs text-neutral-400">Compte principal · BNP Paribas</div>
          </div>
        </Card>
        <KPICard
          label="Encaissements du mois"
          value={formatEuro(encaissements)}
          trend="up"
          trendValue="+8.2%"
          icon={ArrowUpRight}
        />
        <KPICard
          label="Décaissements du mois"
          value={formatEuro(decaissements)}
          trend="down"
          trendValue="-2.1%"
          icon={ArrowDownRight}
        />
        <KPICard
          label="Prévision à 30 jours"
          value={formatEuro(previsionJ30)}
          trend="up"
          trendValue="+22.4%"
          icon={Zap}
          accent
        />
      </div>

      <Card className="p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="font-semibold text-neutral-900">
              Évolution et prévision de trésorerie
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Projection basée sur vos encaissements et décaissements prévus
            </p>
          </div>
          <Badge variant="gold">Prévision</Badge>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradTreasury" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C6A75E" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#C6A75E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis
                dataKey="day"
                stroke="#9ca3af"
                fontSize={12}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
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
                dataKey="solde"
                stroke="#C6A75E"
                strokeWidth={3}
                fill="url(#gradTreasury)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <h3 className="font-semibold text-neutral-900 mb-4">Encaissements à venir</h3>
          <div className="space-y-3">
            {[
              { name: 'Studio Lumière', amount: 3840, date: 'Dans 5 jours' },
              { name: 'Café des Arts', amount: 960, date: 'Dans 12 jours' },
              { name: 'Boucherie Leblanc', amount: 2160, date: 'Dans 18 jours' },
            ].map((e, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-emerald-50/50 border border-emerald-100"
              >
                <div>
                  <div className="text-sm font-medium text-neutral-900">{e.name}</div>
                  <div className="text-xs text-neutral-500">{e.date}</div>
                </div>
                <div className="text-sm font-semibold text-emerald-700">
                  +{formatEuro(e.amount)}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-neutral-900 mb-4">Décaissements prévus</h3>
          <div className="space-y-3">
            {[
              { name: 'Loyer bureau', amount: 1200, date: 'Le 1er du mois' },
              { name: 'URSSAF', amount: 850, date: 'Le 15' },
              { name: 'Google Ads', amount: 450, date: 'Le 20' },
            ].map((e, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 border border-neutral-200"
              >
                <div>
                  <div className="text-sm font-medium text-neutral-900">{e.name}</div>
                  <div className="text-xs text-neutral-500">{e.date}</div>
                </div>
                <div className="text-sm font-semibold text-neutral-700">
                  −{formatEuro(e.amount)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
