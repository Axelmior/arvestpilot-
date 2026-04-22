import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from './Card';

export default function KPICard({ label, value, trend, trendValue, icon: Icon, accent }) {
  const positive = trend === 'up';

  return (
    <Card hover className="p-6 relative overflow-hidden">
      {accent && (
        <div
          className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-[0.06] -mr-8 -mt-8"
          style={{ background: '#C6A75E' }}
        />
      )}
      <div className="flex items-start justify-between mb-4 relative">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: accent ? 'rgba(198, 167, 94, 0.1)' : '#f5f5f5' }}
        >
          <Icon
            className="w-5 h-5"
            style={{ color: accent ? '#C6A75E' : '#525252' }}
            strokeWidth={2}
          />
        </div>
        {trendValue && (
          <div
            className={`inline-flex items-center gap-0.5 text-xs font-medium ${
              positive ? 'text-emerald-600' : 'text-red-600'
            }`}
          >
            {positive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {trendValue}
          </div>
        )}
      </div>
      <div
        className="text-xs text-neutral-500 mb-1 uppercase tracking-wider"
        style={{ letterSpacing: '0.08em' }}
      >
        {label}
      </div>
      <div className="text-3xl font-semibold tracking-tight text-neutral-900">{value}</div>
    </Card>
  );
}
