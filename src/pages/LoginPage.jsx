import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';
import Button from '../components/Button';

export default function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState('demo@arvestpilot.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ email, name: 'Jean Moreau', company: 'Moreau Conseil' });
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Visuel de gauche */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2d2d2d 100%)' }}
      >
        <div className="absolute inset-0">
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #C6A75E 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #C6A75E 0%, transparent 70%)' }}
          />
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Logo size="md" light />
          <div className="max-w-md">
            <div className="mb-6">
              <svg className="w-8 h-8 mb-4" fill="#C6A75E" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-2xl text-white font-light leading-relaxed">
                Depuis que j'utilise Arvest Pilot, je prends mes décisions en 5 minutes au lieu
                de 2 heures. Un outil qui a vraiment transformé mon pilotage.
              </p>
            </div>
            <div>
              <div className="font-semibold text-white">Sophie Laurent</div>
              <div className="text-sm text-neutral-400">
                Dirigeante, Atelier Laurent &amp; Associés
              </div>
            </div>
          </div>
          <div className="text-xs text-neutral-500">© 2026 Arvest Pilot</div>
        </div>
      </div>

      {/* Formulaire */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Logo size="md" />
          </div>
          <button
            onClick={onBack}
            className="text-sm text-neutral-500 hover:text-neutral-900 mb-8 inline-flex items-center gap-1"
          >
            ← Retour à l'accueil
          </button>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 mb-2">
            Bon retour parmi nous
          </h1>
          <p className="text-neutral-600 mb-8">
            Connectez-vous pour accéder à votre tableau de bord.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Email professionnel
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm"
                  placeholder="vous@entreprise.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-neutral-700">Mot de passe</label>
                <a href="#" className="text-xs text-neutral-600 hover:text-neutral-900">
                  Oublié ?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-neutral-600">
              <input type="checkbox" className="w-4 h-4 rounded border-neutral-300" />
              Rester connecté pendant 30 jours
            </label>

            <Button type="submit" variant="primary" size="lg" className="w-full" onClick={handleSubmit}>
              Se connecter
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-neutral-600">
            Pas encore de compte ?{' '}
            <a href="#" className="font-medium text-neutral-900 hover:underline">
              Demander une démo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
