import { useState } from 'react';
import { FileSpreadsheet, FileText, Upload, Download } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

export default function SettingsModule({ user }) {
  const [tab, setTab] = useState('profile');
  const tabs = [
    { id: 'profile', label: 'Profil' },
    { id: 'company', label: 'Entreprise' },
    { id: 'billing', label: 'Facturation' },
    { id: 'imports', label: 'Imports / Exports' },
    { id: 'security', label: 'Sécurité' },
  ];

  return (
    <Card className="overflow-hidden">
      <div className="flex border-b border-neutral-200 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors relative ${
              tab === t.id ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {t.label}
            {tab === t.id && (
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ background: '#C6A75E' }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === 'profile' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                Informations personnelles
              </h3>
              <p className="text-sm text-neutral-500 mb-6">Mettez à jour vos coordonnées.</p>
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-xl"
                  style={{ background: 'linear-gradient(135deg, #C6A75E 0%, #B8963F 100%)' }}
                >
                  {user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <Button variant="secondary" size="sm">
                    Changer l'avatar
                  </Button>
                  <div className="text-xs text-neutral-500 mt-1">JPG, PNG. 2 Mo max.</div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Nom complet
                  </label>
                  <input
                    defaultValue={user.name}
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">Email</label>
                  <input
                    defaultValue={user.email}
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Téléphone
                  </label>
                  <input
                    defaultValue="+33 6 12 34 56 78"
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">Fonction</label>
                  <input
                    defaultValue="Dirigeant"
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex justify-end gap-2">
              <Button variant="secondary">Annuler</Button>
              <Button variant="primary">Enregistrer</Button>
            </div>
          </div>
        )}

        {tab === 'company' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                Informations de l'entreprise
              </h3>
              <p className="text-sm text-neutral-500 mb-6">
                Ces informations apparaîtront sur vos documents.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Raison sociale
                  </label>
                  <input
                    defaultValue={user.company}
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">SIRET</label>
                  <input
                    defaultValue="123 456 789 00012"
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    TVA Intracom
                  </label>
                  <input
                    defaultValue="FR12345678901"
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Forme juridique
                  </label>
                  <select className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white">
                    <option>SARL</option>
                    <option>SAS</option>
                    <option>EURL</option>
                    <option>Auto-entrepreneur</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">Adresse</label>
                  <input
                    defaultValue="12 rue de la Paix, 75002 Paris"
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-lg focus:border-neutral-400"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'imports' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">Imports et exports</h3>
              <p className="text-sm text-neutral-500 mb-6">
                Importez vos données depuis Excel ou CSV, exportez vos tableaux de bord.
              </p>
              <div className="space-y-3">
                <Card className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(198, 167, 94, 0.1)' }}
                    >
                      <FileSpreadsheet className="w-5 h-5" style={{ color: '#C6A75E' }} />
                    </div>
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">
                        Importer des ventes
                      </div>
                      <div className="text-xs text-neutral-500">
                        Fichier Excel ou CSV · Modèle disponible
                      </div>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" icon={Upload}>
                    Importer
                  </Button>
                </Card>
                <Card className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(198, 167, 94, 0.1)' }}
                    >
                      <FileSpreadsheet className="w-5 h-5" style={{ color: '#C6A75E' }} />
                    </div>
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">
                        Importer des charges
                      </div>
                      <div className="text-xs text-neutral-500">
                        Fichier Excel ou CSV · Modèle disponible
                      </div>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" icon={Upload}>
                    Importer
                  </Button>
                </Card>
                <Card className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-neutral-700" />
                    </div>
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">
                        Exporter le dashboard en PDF
                      </div>
                      <div className="text-xs text-neutral-500">
                        Rapport mensuel complet · Prêt à partager
                      </div>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" icon={Download}>
                    Exporter
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        )}

        {tab === 'billing' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">Abonnement</h3>
              <p className="text-sm text-neutral-500 mb-6">
                Gérez votre formule et votre moyen de paiement.
              </p>
              <Card
                className="p-6"
                style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div
                      className="text-xs uppercase tracking-widest text-neutral-400 mb-1"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      Plan actuel
                    </div>
                    <div className="text-2xl font-semibold text-white">
                      Arvest Pilot Business
                    </div>
                  </div>
                  <Badge variant="gold">Actif</Badge>
                </div>
                <div className="text-3xl font-semibold text-white mb-1">
                  49 € <span className="text-sm text-neutral-400">/ mois HT</span>
                </div>
                <div className="text-xs text-neutral-400 mb-4">
                  Prochaine facturation le 15 mai 2026
                </div>
                <div className="flex gap-2">
                  <Button variant="gold" size="sm">
                    Mettre à niveau
                  </Button>
                  <button className="px-3 py-1.5 text-xs text-neutral-300 hover:text-white">
                    Annuler
                  </button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">Sécurité du compte</h3>
              <p className="text-sm text-neutral-500 mb-6">
                Protégez l'accès à vos données financières.
              </p>
              <div className="space-y-4">
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">Mot de passe</div>
                      <div className="text-xs text-neutral-500">
                        Dernière modification il y a 3 mois
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Modifier
                    </Button>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">
                        Authentification à deux facteurs
                      </div>
                      <div className="text-xs text-neutral-500">
                        Ajoutez une couche de sécurité supplémentaire
                      </div>
                    </div>
                    <Button variant="primary" size="sm">
                      Activer
                    </Button>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">Sessions actives</div>
                      <div className="text-xs text-neutral-500">2 appareils connectés</div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Gérer
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
