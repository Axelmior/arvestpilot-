import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Upload,
  Edit2,
  Trash2,
  ChevronDown,
  CheckCircle2,
  Clock,
  X,
} from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { MOCK_SALES } from '../data/mockData';
import { formatEuro, formatEuroDecimal, formatDate } from '../utils/format';

function SaleModal({ sale, onClose, onSave }) {
  const [form, setForm] = useState(
    sale || {
      date: new Date().toISOString().slice(0, 10),
      client: '',
      category: 'Conseil',
      description: '',
      ht: 0,
      tva: 0,
      ttc: 0,
      status: 'pending',
    }
  );

  const handleHT = (v) => {
    const ht = parseFloat(v) || 0;
    const tva = Math.round(ht * 0.2 * 100) / 100;
    setForm({ ...form, ht, tva, ttc: ht + tva });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-sm">
      <Card className="w-full max-w-lg p-6 shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-neutral-900">
            {sale ? 'Modifier la vente' : 'Nouvelle vente'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Statut</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white"
              >
                <option value="pending">En attente</option>
                <option value="paid">Payé</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">Client</label>
            <input
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
              placeholder="Nom du client"
              className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">Catégorie</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white"
            >
              <option>Conseil</option>
              <option>Formation</option>
              <option>Prestation</option>
              <option>Produit</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">Description</label>
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Objet de la vente"
              className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Montant HT</label>
              <input
                type="number"
                value={form.ht}
                onChange={(e) => handleHT(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">TVA</label>
              <input
                type="number"
                value={form.tva}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tva: parseFloat(e.target.value) || 0,
                    ttc: (form.ht || 0) + (parseFloat(e.target.value) || 0),
                  })
                }
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">TTC</label>
              <input
                type="number"
                value={form.ttc}
                readOnly
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-neutral-50 font-semibold"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onClose}>
            Annuler
          </Button>
          <Button variant="primary" onClick={() => onSave(form)}>
            Enregistrer
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function SalesModule() {
  const [sales, setSales] = useState(MOCK_SALES);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    let r = [...sales];
    if (search) {
      const s = search.toLowerCase();
      r = r.filter(
        (x) =>
          x.client.toLowerCase().includes(s) || x.description.toLowerCase().includes(s)
      );
    }
    if (statusFilter !== 'all') r = r.filter((x) => x.status === statusFilter);
    r.sort((a, b) => {
      let va = a[sortBy];
      let vb = b[sortBy];
      if (typeof va === 'string') {
        va = va.toLowerCase();
        vb = vb.toLowerCase();
      }
      return sortDir === 'asc' ? (va > vb ? 1 : -1) : va < vb ? 1 : -1;
    });
    return r;
  }, [sales, search, sortBy, sortDir, statusFilter]);

  const total = filtered.reduce((s, x) => s + x.ttc, 0);
  const paid = filtered.filter((x) => x.status === 'paid').reduce((s, x) => s + x.ttc, 0);
  const pending = filtered.filter((x) => x.status === 'pending').reduce((s, x) => s + x.ttc, 0);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer cette vente ?')) setSales(sales.filter((s) => s.id !== id));
  };

  const handleSave = (data) => {
    if (editing) {
      setSales(sales.map((s) => (s.id === editing.id ? { ...data, id: editing.id } : s)));
    } else {
      setSales([{ ...data, id: Date.now() }, ...sales]);
    }
    setShowModal(false);
    setEditing(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card className="p-5">
          <div
            className="text-xs text-neutral-500 uppercase tracking-wider mb-1"
            style={{ letterSpacing: '0.08em' }}
          >
            Total ventes
          </div>
          <div className="text-2xl font-semibold text-neutral-900">{formatEuro(total)}</div>
        </Card>
        <Card className="p-5">
          <div
            className="text-xs text-neutral-500 uppercase tracking-wider mb-1"
            style={{ letterSpacing: '0.08em' }}
          >
            Encaissé
          </div>
          <div className="text-2xl font-semibold text-emerald-600">{formatEuro(paid)}</div>
        </Card>
        <Card className="p-5">
          <div
            className="text-xs text-neutral-500 uppercase tracking-wider mb-1"
            style={{ letterSpacing: '0.08em' }}
          >
            En attente
          </div>
          <div className="text-2xl font-semibold text-amber-600">{formatEuro(pending)}</div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-neutral-200 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un client, une facture..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-neutral-400"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="paid">Payé</option>
            <option value="pending">En attente</option>
          </select>
          <Button variant="secondary" size="md" icon={Upload}>
            Importer
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={() => {
              setEditing(null);
              setShowModal(true);
            }}
          >
            Ajouter
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className="text-left text-xs text-neutral-500 uppercase tracking-wider border-b border-neutral-200"
                style={{ letterSpacing: '0.08em' }}
              >
                {[
                  { k: 'date', l: 'Date' },
                  { k: 'client', l: 'Client' },
                  { k: 'category', l: 'Catégorie' },
                  { k: 'description', l: 'Description' },
                  { k: 'ht', l: 'Montant HT', align: 'right' },
                  { k: 'tva', l: 'TVA', align: 'right' },
                  { k: 'ttc', l: 'Montant TTC', align: 'right' },
                  { k: 'status', l: 'Statut' },
                ].map((h) => (
                  <th
                    key={h.k}
                    className={`py-3 px-4 font-medium ${h.align === 'right' ? 'text-right' : ''}`}
                  >
                    <button
                      onClick={() => toggleSort(h.k)}
                      className="inline-flex items-center gap-1 hover:text-neutral-900"
                    >
                      {h.l}
                      {sortBy === h.k && (
                        <ChevronDown
                          className={`w-3 h-3 transition-transform ${
                            sortDir === 'asc' ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </button>
                  </th>
                ))}
                <th className="py-3 px-4 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sale) => (
                <tr
                  key={sale.id}
                  className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors"
                >
                  <td className="py-3.5 px-4 text-sm text-neutral-600">{formatDate(sale.date)}</td>
                  <td className="py-3.5 px-4 text-sm font-medium text-neutral-900">{sale.client}</td>
                  <td className="py-3.5 px-4 text-sm">
                    <Badge>{sale.category}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-sm text-neutral-600">{sale.description}</td>
                  <td className="py-3.5 px-4 text-sm text-neutral-600 text-right tabular-nums">
                    {formatEuroDecimal(sale.ht)}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-neutral-500 text-right tabular-nums">
                    {formatEuroDecimal(sale.tva)}
                  </td>
                  <td className="py-3.5 px-4 text-sm font-semibold text-neutral-900 text-right tabular-nums">
                    {formatEuroDecimal(sale.ttc)}
                  </td>
                  <td className="py-3.5 px-4 text-sm">
                    {sale.status === 'paid' ? (
                      <Badge variant="success">
                        <CheckCircle2 className="w-3 h-3" /> Payé
                      </Badge>
                    ) : (
                      <Badge variant="warning">
                        <Clock className="w-3 h-3" /> En attente
                      </Badge>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditing(sale);
                          setShowModal(true);
                        }}
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-neutral-200 flex items-center justify-between text-sm text-neutral-500">
          <div>
            {filtered.length} vente{filtered.length > 1 ? 's' : ''}
          </div>
          <div>
            Total :{' '}
            <span className="font-semibold text-neutral-900">{formatEuro(total)}</span>
          </div>
        </div>
      </Card>

      {showModal && (
        <SaleModal
          sale={editing}
          onClose={() => {
            setShowModal(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}
    </>
  );
}
