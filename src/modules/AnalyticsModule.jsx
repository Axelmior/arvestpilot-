import {
  CheckCircle2,
  AlertTriangle,
  Info,
  Award,
  Receipt,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { BarChart, Bar, XAxis, ResponsiveContainer } from 'recharts';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { formatEuro } from '../utils/format';

export default function AnalyticsModule() {
  return (
    <>
      {/* Alertes intelligentes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="p-5 border-l-4" style={{ borderLeftColor: '#10b981' }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="font-semibold text-neutral-900 mb-1">
                Très bonne rentabilité ce mois-ci
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Votre marge de 63,9 % dépasse votre moyenne annuelle de 8 points. Continuez ainsi.
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-5 border-l-4" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="font-semibold text-neutral-900 mb-1">Attention : charges en hausse</div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Vos charges marketing ont augmenté de 42 % par rapport au mois précédent.
              </p>
            </div>
          </div>
        </Card>
        <Card className="p-5 border-l-4" style={{ borderLeftColor: '#C6A75E' }}>
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(198, 167, 94, 0.15)' }}
            >
              <Info className="w-5 h-5" style={{ color: '#C6A75E' }} />
            </div>
            <div>
              <div className="font-semibold text-neutral-900 mb-1">
                2 factures en attente de paiement
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Total de 3 120 € à recouvrer. Pensez à relancer vos clients.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Indicateurs intelligents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4" style={{ color: '#C6A75E' }} />
            <span
              className="text-xs text-neutral-500 uppercase tracking-wider"
              style={{ letterSpacing: '0.08em' }}
            >
              Client le plus rentable
            </span>
          </div>
          <div className="text-2xl font-semibold text-neutral-900 mb-2">Studio Lumière</div>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <div className="text-xs text-neutral-500">CA généré</div>
              <div className="font-semibold text-neutral-900">{formatEuro(15400)}</div>
            </div>
            <div className="w-px h-8 bg-neutral-200" />
            <div>
              <div className="text-xs text-neutral-500">Marge moyenne</div>
              <div className="font-semibold text-emerald-600">72%</div>
            </div>
            <div className="w-px h-8 bg-neutral-200" />
            <div>
              <div className="text-xs text-neutral-500">Fréquence</div>
              <div className="font-semibold text-neutral-900">2.3 / mois</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-1">
            <Receipt className="w-4 h-4 text-neutral-500" />
            <span
              className="text-xs text-neutral-500 uppercase tracking-wider"
              style={{ letterSpacing: '0.08em' }}
            >
              Charge la plus importante
            </span>
          </div>
          <div className="text-2xl font-semibold text-neutral-900 mb-2">Loyer bureau</div>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <div className="text-xs text-neutral-500">Montant mensuel</div>
              <div className="font-semibold text-neutral-900">{formatEuro(1200)}</div>
            </div>
            <div className="w-px h-8 bg-neutral-200" />
            <div>
              <div className="text-xs text-neutral-500">% des charges</div>
              <div className="font-semibold text-neutral-900">29%</div>
            </div>
            <div className="w-px h-8 bg-neutral-200" />
            <div>
              <div className="text-xs text-neutral-500">Type</div>
              <Badge variant="gold">Fixe</Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Comparaison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card className="p-6">
          <h3 className="font-semibold text-neutral-900 mb-4">Évolution CA vs mois précédent</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-600">Mars 2026</span>
                <span className="font-semibold text-neutral-900">{formatEuro(10200)}</span>
              </div>
              <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-neutral-400 rounded-full" style={{ width: '82%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-900">Avril 2026</span>
                <span className="font-semibold text-neutral-900">{formatEuro(12400)}</span>
              </div>
              <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: '100%', background: '#C6A75E' }}
                />
              </div>
            </div>
            <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
              <span className="text-sm text-neutral-600">Évolution</span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
                <ArrowUpRight className="w-4 h-4" /> +21,6% (+{formatEuro(2200)})
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-neutral-900 mb-4">Marge mensuelle moyenne</h3>
          <div className="flex items-baseline gap-3 mb-4">
            <div className="text-4xl font-semibold text-neutral-900">
              61,4<span className="text-2xl text-neutral-400">%</span>
            </div>
            <Badge variant="success">+2,5 pt</Badge>
          </div>
          <p className="text-sm text-neutral-600 mb-4">Sur les 6 derniers mois</p>
          <div className="h-24">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { m: 'Nov', v: 58 },
                  { m: 'Déc', v: 62 },
                  { m: 'Jan', v: 59 },
                  { m: 'Fév', v: 60 },
                  { m: 'Mar', v: 63 },
                  { m: 'Avr', v: 64 },
                ]}
              >
                <XAxis
                  dataKey="m"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                  stroke="#9ca3af"
                />
                <Bar dataKey="v" fill="#C6A75E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recommandations */}
      <Card
        className="p-6"
        style={{ background: 'linear-gradient(135deg, #fafaf9 0%, #ffffff 100%)' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4" style={{ color: '#C6A75E' }} />
          <h3 className="font-semibold text-neutral-900">Recommandations personnalisées</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg border border-neutral-200">
            <div className="text-sm font-medium text-neutral-900 mb-1">Relancez vos impayés</div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              2 factures sont en attente depuis plus de 7 jours. Un rappel amical pourrait
              débloquer 3 120 €.
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-neutral-200">
            <div className="text-sm font-medium text-neutral-900 mb-1">
              Optimisez vos charges marketing
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Vos dépenses Google Ads ont bondi sans impact visible sur le CA. Analysez le ROI
              avant de poursuivre.
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-neutral-200">
            <div className="text-sm font-medium text-neutral-900 mb-1">
              Développez vos meilleurs clients
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Studio Lumière génère 23% de votre CA. Proposez-leur un contrat annuel pour
              sécuriser ce revenu.
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-neutral-200">
            <div className="text-sm font-medium text-neutral-900 mb-1">Trésorerie saine</div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Votre prévision à 30 jours est positive. C'est un bon moment pour investir ou
              épargner.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}
