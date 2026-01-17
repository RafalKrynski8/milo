# ⚔️ Projet Milo

> **Milo** est le compagnon numérique ultime pour le personnel de la Défense Belge. Une "Super-App" Offline-First pour la carrière, le terrain et l'entraînement.

## 📚 Documentation

La documentation du projet est située dans le dossier `docs/` :

*   **[📜 Cahier des Charges](./docs/cahier_des_charges.md)** : Vision, Fonctionnalités (MVP), et Standards Militaires (SOF/PIM).
*   **[🗄️ Base de Données](./docs/database_schema.md)** : Architecture Supabase, Schémas (`app` vs `ref`) et Sécurité (RLS).
*   **[📂 Structure du Projet](./docs/project_structure.md)** : Guide d'organisation du Monorepo, règles de "Colocation" et "Feature-First".

## 🚀 Démarrage Rapide

### Pré-requis
*   Node.js 20+
*   Supabase CLI (optionnel, pour générer les types)

### Installation
```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'accès Supabase (cloud)
# Crée un fichier apps/web/.env.local avec :
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# 3. Lancer le développement (web)
# Web Admin :
npx turbo run dev --filter=web
```

## 🏗️ Architecture

Ce projet est un Monorepo géré par **Turborepo** :
*   `apps/web` : Administration Web (Next.js).
*   `packages/shared` : Logique métier partagée.
*   `packages/ui` : Composants UI partagés.
