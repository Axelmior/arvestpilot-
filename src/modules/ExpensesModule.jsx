import { useState, useMemo } from 'react';
import { Search, Plus, Upload, Edit2, Trash2, ChevronDown, X } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { MOCK_EXPENSES } from '../data/mockData';
import { formatEuro, formatEuroDecimal, formatDate } from '../utils/format';

function ExpenseModal({ expense, onClose, onSave }) {
  const [form, setForm] = useState(
    expense || {
      date: new Date().toISOString().slice(0, 10),
      supplier: '',
      category: 'Logiciels',
      description: '',
      ht: 0,
      tva: 0,
      ttc: 0,
      type: 'variable',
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
            {expense ? 'Modifier la charge' : 'Nouvelle charge'}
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
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white"
              >
                <option value="fixed">Fixe</option>
                <option value="variable">Variable</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">Fournisseur</label>
            <input
              value={form.supplier}
              onChange={(e) => setForm({ ...form, supplier: e.target.value })}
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
              <option>Logiciels</option>
              <option>Loyer</option>
              <option>Charges sociales</option>
              <option>Marketing</option>
              <option>Déplacements</option>
              <option>Énergie</option>
              <option>Assurances</option>
              <option>Fournitures</option>
              <option>Honoraires</option>
              <option>Autres</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">Description</label>
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">HT</label>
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

export default function ExpensesModule() {
  const [expenses, setExpenses] = useState(MOCK_EXPENSES);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    let r = [...expenses];
    if (search) {
      const s = search.toLowerCase();
      r = r.filter(
        (x) =>
          x.supplier.toLowerCase().includes(s) || x.description.toLowerCase().includes(s)
      );
    }
    if (typeFilter !== 'all') r = r.filter((x) => x.type === typeFilter);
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
  }, [expenses, search, sortBy, sortDir, typeFilter]);

  const total = filtered.reduce((s, x) => s + x.ttc, 0);
  const fixed = filtered.filter((x) => x.type === 'fixed').reduce((s, x) => s + x.ttc, 0);
  const variable = filtered.filter((x) => x.type === 'variable').reduce((s, x) => s + x.ttc, 0);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer cette charge ?'))
      setExpenses(expenses.filter((s) => s.id !== id));
  };

  const handleSave = (data) => {
    if (editing)
      setExpenses(expenses.map((s) => (s.id === editing.id ? { ...data, id: editing.id } : s)));
    else setExpenses([{ ...data, id: Date.now() }, ...expenses]);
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
            Total charges
          </div>
          <div className="text-2xl font-semibold text-neutral-900">{formatEuro(total)}</div>
        </Card>
        <Card className="p-5">
          <div
            className="text-xs text-neutral-500 uppercase tracking-wider mb-1"
            style={{ letterSpacing: '0.08em' }}
          >
            Charges fixes
          </div>
          <div className="text-2xl font-semibold text-neutral-900">{formatEuro(fixed)}</div>
        </Card>
        <Card className="p-5">
          <div
            className="text-xs text-neutral-500 uppercase tracking-wider mb-1"
            style={{ letterSpacing: '0.08em' }}
          >
            Charges variables
          </div>
          <div className="text-2xl font-semibold text-neutral-900">{formatEuro(variable)}</div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-neutral-200 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un fournisseur..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-neutral-400"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white"
          >
            <option value="all">Tous types</option>
            <option value="fixed">Fixes</option>
            <option value="variable">Variables</option>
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
                  { k: 'supplier', l: 'Fournisseur' },
                  { k: 'category', l: 'Catégorie' },
                  { k: 'description', l: 'Description' },
                  { k: 'ht', l: 'HT', align: 'right' },
                  { k: 'tva', l: 'TVA', align: 'right' },
                  { k: 'ttc', l: 'TTC', align: 'right' },
                  { k: 'type', l: 'Type' },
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
              {filtered.map((e) => (
                <tr
                  key={e.id}
                  className="border-b border-neutral-100 hover:bg-neutral-50/50 transition-colors"
                >
                  <td className="py-3.5 px-4 text-sm text-neutral-600">{formatDate(e.date)}</td>
                  <td className="py-3.5 px-4 text-sm font-medium text-neutral-900">
                    {e.supplier}
                  </td>
                  <td className="py-3.5 px-4 text-sm">
                    <Badge>{e.category}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-sm text-neutral-600">{e.description}</td>
                  <td className="py-3.5 px-4 text-sm text-neutral-600 text-right tabular-nums">
                    {formatEuroDecimal(e.ht)}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-neutral-500 text-right tabular-nums">
                    {formatEuroDecimal(e.tva)}
                  </td>
                  <td className="py-3.5 px-4 text-sm font-semibold text-neutral-900 text-right tabular-nums">
                    {formatEuroDecimal(e.ttc)}
                  </td>
                  <td className="py-3.5 px-4 text-sm">
                    {e.type === 'fixed' ? (
                      <Badge variant="gold">Fixe</Badge>
                    ) : (
                      <Badge>Variable</Badge>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditing(e);
                          setShowModal(true);
                        }}
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(e.id)}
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
            {filtered.length} charge{filtered.length > 1 ? 's' : ''}
          </div>
          <div>
            Total :{' '}
            <span className="font-semibold text-neutral-900">{formatEuro(total)}</span>
          </div>
        </div>
      </Card>

      {showModal && (
        <ExpenseModal
          expense={editing}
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
