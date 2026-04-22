# Arvest Pilot

Application web de pilotage financier pour TPE, PME, commerçants, artisans et indépendants. Permet aux dirigeants de visualiser rapidement leur chiffre d'affaires, leurs charges et leur rentabilité.

## Stack technique

- **Vite** + **React 18** (JavaScript)
- **Tailwind CSS** pour le styling
- **Recharts** pour les graphiques
- **Lucide React** pour les icônes

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application démarre sur [http://localhost:5173](http://localhost:5173).

## Build de production

```bash
npm run build
```

Les fichiers compilés sont générés dans le dossier `dist/`.

## Preview du build

```bash
npm run preview
```

## Déploiement sur Vercel

Le projet est prêt pour un déploiement Vercel sans configuration supplémentaire.

### Méthode 1 : Via l'interface Vercel

1. Pousser le projet sur GitHub / GitLab / Bitbucket
2. Importer le repo sur [vercel.com](https://vercel.com)
3. Vercel détecte automatiquement Vite et déploie

### Méthode 2 : Via Vercel CLI

```bash
npm install -g vercel
vercel
```

## Structure du projet

```
arvest-pilot/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Composants UI réutilisables
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── GlobalFilters.jsx
│   │   ├── KPICard.jsx
│   │   ├── Logo.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopBar.jsx
│   ├── data/              # Données simulées
│   │   └── mockData.js
│   ├── modules/           # Modules métier (pages applicatives)
│   │   ├── AnalyticsModule.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ExpensesModule.jsx
│   │   ├── SalesModule.jsx
│   │   ├── SettingsModule.jsx
│   │   └── TreasuryModule.jsx
│   ├── pages/             # Pages publiques
│   │   ├── LandingPage.jsx
│   │   └── LoginPage.jsx
│   ├── utils/             # Utilitaires
│   │   └── format.js
│   ├── App.jsx            # Routing & layout principal
│   ├── index.css          # Styles globaux + Tailwind
│   └── main.jsx           # Point d'entrée React
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Fonctionnalités

- **Landing page commerciale** avec CTA clairs
- **Authentification** (simulée côté client)
- **Dashboard** : 4 KPI principaux, graphiques CA, charges par catégorie, top clients, trésorerie
- **Ventes** : tableau CRUD complet, tri, filtres, calcul TVA automatique
- **Charges** : gestion fixes/variables avec catégorisation
- **Trésorerie** : solde, encaissements, décaissements, prévision 30 jours
- **Analyses** : indicateurs intelligents, alertes, recommandations
- **Paramètres** : profil, entreprise, abonnement, imports/exports, sécurité

## Identité visuelle

- Fond clair, noir/gris dominants
- Couleur d'accent or `#C6A75E`
- Typographie Inter
- Design responsive desktop & mobile

## Licence

Propriétaire — Arvest Pilot © 2026
