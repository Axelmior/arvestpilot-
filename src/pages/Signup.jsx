import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Building2 } from 'lucide-react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import Logo from '../components/Logo';
import Button from '../components/Button';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    setLoading(true);
    setError(null);
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, company },
      },
    });
    if (authError) {
      setError(authError.message === 'User already registered'
        ? 'Un compte existe déjà avec cet email.'
        : 'Une erreur est survenue. Veuillez réessayer.');
    } else {
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Visuel gauche */}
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
            <div className="mb-8 space-y-2">
              {[
                'Tableau de bord temps réel',
                'Suivi ventes & charges',
                'Analyse de trésorerie',
                'Recommandations intelligentes',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(198,167,94,0.2)' }}
                  >
                    <svg className="w-3 h-3" fill="#C6A75E" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-neutral-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <p className="text-neutral-400 text-sm">
              Rejoignez plus de 500 dirigeants qui pilotent leur activité avec Arvest Pilot.
            </p>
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
          <Link
            to="/"
            className="text-sm text-neutral-500 hover:text-neutral-900 mb-8 inline-flex items-center gap-1 transition-colors"
          >
            ← Retour à l'accueil
          </Link>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 mb-2 mt-8">
            Créer votre compte
          </h1>
          <p className="text-neutral-600 mb-8">
            Accédez à votre espace de pilotage en quelques secondes.
          </p>

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
              Compte créé avec succès ! Redirection en cours…
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm transition-colors"
                    placeholder="Jean Dupont"
                  />
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Entreprise
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm transition-colors"
                    placeholder="Votre entreprise"
                  />
                </div>
              </div>
            </div>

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
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm transition-colors"
                  placeholder="vous@entreprise.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-neutral-200 rounded-lg focus:border-neutral-900 text-sm transition-colors"
                  placeholder="Minimum 6 caractères"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading || success}
            >
              {loading ? 'Création du compte…' : 'Créer mon compte'}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-neutral-600">
            Déjà un compte ?{' '}
            <Link to="/login" className="font-medium text-neutral-900 hover:underline">
              Se connecter
            </Link>
          </div>

          <p className="mt-6 text-center text-xs text-neutral-400">
            En créant un compte, vous acceptez nos conditions d'utilisation.
          </p>
        </div>
      </div>
    </div>
  );
}
