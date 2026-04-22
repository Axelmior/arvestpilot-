import { Filter, X } from 'lucide-react';
import Card from './Card';

export default function GlobalFilters({ filters, setFilters }) {
  const reset = () =>
    setFilters({ period: 'month', year: '2026', client: 'all', category: 'all' });

  const hasActiveFilter =
    filters.period !== 'month' || filters.client !== 'all' || filters.category !== 'all';

  return (
    <Card className="p-4 mb-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-neutral-500">
          <Filter className="w-4 h-4" />
          <span className="font-medium">Filtres</span>
        </div>
        <select
          value={filters.period}
          onChange={(e) => setFilters({ ...filters, period: e.target.value })}
          className="px-3 py-1.5 text-sm border border-neutral-200 rounded-lg bg-white focus:border-neutral-400"
        >
          <option value="month">Ce mois</option>
          <option value="quarter">Ce trimestre</option>
          <option value="year">Cette année</option>
          <option value="all">Toutes périodes</option>
        </select>
        <select
          value={filters.year}
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          className="px-3 py-1.5 text-sm border border-neutral-200 rounded-lg bg-white focus:border-neutral-400"
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
        </select>
        <select
          value={filters.client}
          onChange={(e) => setFilters({ ...filters, client: e.target.value })}
          className="px-3 py-1.5 text-sm border border-neutral-200 rounded-lg bg-white focus:border-neutral-400"
        >
          <option value="all">Tous les clients</option>
          <option value="Boulangerie Dupont">Boulangerie Dupont</option>
          <option value="Atelier Martin">Atelier Martin</option>
          <option value="Studio Lumière">Studio Lumière</option>
        </select>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="px-3 py-1.5 text-sm border border-neutral-200 rounded-lg bg-white focus:border-neutral-400"
        >
          <option value="all">Toutes catégories</option>
          <option value="Conseil">Conseil</option>
          <option value="Formation">Formation</option>
          <option value="Prestation">Prestation</option>
        </select>
        {hasActiveFilter && (
          <button
            onClick={reset}
            className="text-xs text-neutral-500 hover:text-neutral-900 inline-flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Réinitialiser
          </button>
        )}
      </div>
    </Card>
  );
}
