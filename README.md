# 🗺️ Cartographie des Bassins de Production - Cameroun

Plateforme de web-mapping pour la visualisation et l'analyse des bassins de production (agriculture, élevage, pêche) au Cameroun par divisions administratives.

## 📋 Description

Ce projet est une application web interactive développée avec Next.js et Leaflet.js permettant de cartographier et d'analyser les bassins de production économique au Cameroun. Il offre une visualisation géographique des données de production agricole, d'élevage et de pêche à travers les régions et départements du pays.

## ✨ Fonctionnalités

- 🗺️ **Carte interactive** avec Leaflet.js
- 🔍 **Recherche géographique** avancée
- 🎯 **Filtrage multi-critères** (secteur, région, département)
- 📊 **Visualisation de statistiques** avec graphiques dynamiques
- 💡 **Infobulles interactives** avec données détaillées
- 🎨 **Légende dynamique** contextuelle
- 📱 **Design responsive** et moderne
- ⚡ **Performance optimisée** avec Next.js 14

## 🚀 Technologies Utilisées

### Frontend
- **Next.js 14** - Framework React avec TypeScript
- **Leaflet.js** - Bibliothèque de cartographie
- **React-Leaflet** - Intégration React pour Leaflet
- **Tailwind CSS** - Framework CSS utilitaire
- **Recharts** - Bibliothèque de graphiques
- **Lucide React** - Icônes modernes
- **Framer Motion** - Animations fluides

### Backend (à intégrer)
- **PostGIS** - Base de données spatiale
- **API REST** - Communication avec le backend
- **GeoJSON** - Format de données géographiques

## 📦 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone [url-du-repo]
cd cameroon-mapping
```

2. **Installer les dépendances**
```bash
npm install
# ou
yarn install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env.local
```

Modifier `.env.local` avec vos configurations :
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

4. **Lancer le serveur de développement**
```bash
npm run dev
# ou
yarn dev
```

5. **Ouvrir l'application**
Naviguer vers [http://localhost:3000](http://localhost:3000)

## 🏗️ Structure du Projet

```
src/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/
│   ├── Header.tsx          # En-tête de l'application
│   ├── FilterPanel.tsx     # Panneau de filtres
│   ├── SearchBar.tsx       # Barre de recherche
│   ├── Map.tsx             # Composant carte Leaflet
│   ├── Legend.tsx          # Légende de la carte
│   ├── StatsPanel.tsx      # Panneau statistiques
│   └── InfoModal.tsx       # Modal d'information
├── services/
│   └── api.ts              # Service API
├── types/
│   └── index.ts            # Types TypeScript
├── constants/
│   └── index.ts            # Constantes
└── utils/
    └── index.ts            # Fonctions utilitaires
```

## 🔧 Configuration

### API Backend

Le frontend communique avec une API REST. Configurez l'URL de l'API dans `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://votre-api.com/api
```

### Endpoints attendus

- `GET /regions` - Liste des régions
- `GET /departments` - Liste des départements
- `GET /production` - Données de production
- `GET /bassins` - Bassins de production
- `GET /stats` - Statistiques agrégées
- `GET /geojson/:type` - Données géographiques GeoJSON

## 📊 Données

### Format des données de production

```typescript
{
  id: string;
  sector: 'agriculture' | 'elevage' | 'peche';
  department: string;
  region: string;
  productType: string;
  quantity: number;
  unit: string;
  year: number;
  value?: number;
}
```

## 🎨 Personnalisation

### Modifier les couleurs

Éditer `tailwind.config.ts` pour personnaliser le thème :

```typescript
colors: {
  primary: {
    500: '#22c55e',
    600: '#16a34a',
    // ...
  }
}
```

### Ajouter des secteurs

Modifier `src/constants/index.ts` :

```typescript
export const SECTORS = [
  { value: 'nouveau_secteur', label: 'Nouveau Secteur', color: '#color', icon: '🔥' },
];
```

## 🚢 Déploiement

### Vercel (Recommandé)

```bash
npm run build
vercel deploy
```

### Docker

```bash
docker build -t cameroon-mapping .
docker run -p 3000:3000 cameroon-mapping
```

### Build statique

```bash
npm run build
npm run start
```

## 📝 Scripts Disponibles

- `npm run dev` - Lancer en mode développement
- `npm run build` - Build pour la production
- `npm run start` - Lancer le serveur de production
- `npm run lint` - Vérifier le code avec ESLint

## 🤝 Contribution

Ce projet est un projet académique pour le cours de SIG de 5ème année Génie Informatique.

### Workflow de contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Projet académique - 2025-2026

## 👥 Équipe

Projet réalisé par des étudiants de 5GI dans le cadre du cours de Systèmes d'Information Géographique.

## 🐛 Rapporter un Bug

Ouvrir une issue avec :
- Description du bug
- Étapes pour le reproduire
- Comportement attendu vs actuel
- Screenshots si applicable

## 📞 Contact

Pour toute question concernant le projet, contactez l'équipe via [votre-email@example.com]

## 🙏 Remerciements

- OpenStreetMap pour les données cartographiques
- Leaflet.js pour la bibliothèque de cartographie
- Anthropic Claude pour l'assistance au développement
- Les enseignants du cours de SIG

---

**Année académique:** 2025-2026  
**Formation:** 5GI - Génie Informatique