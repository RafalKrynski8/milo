# 📂 Organisation du Projet & Structure des Dossiers
**Projet:** Milo
**Philosophie:** Feature-First & Colocation
**Date:** 16 Janvier 2026

Ce document définit les règles d'organisation des fichiers pour le Monorepo Milo. L'objectif est de garder le code maintenable en regroupant les fichiers par **fonctionnalité** plutôt que par type technique.

---

## 1. Principes Généraux

### A. Feature-First (Par Fonctionnalité)
Au lieu de séparer `components/`, `hooks/`, `utils/` globalement, nous les regroupons par **Domaine Métier** (Feature).
*   *Exemple :* Tout ce qui concerne le "Sport" va dans un dossier `features/sport`.

### B. Colocation (Proximité)
Si un composant n'est utilisé que sur **une seule page**, il doit être rangé **dans le dossier de cette page**.
*   *Pourquoi ?* On évite de polluer le dossier `components` global avec des éléments à usage unique.
*   *Règle :* "Rapprocher le code de l'endroit où il est utilisé."

### C. Code Partagé (Shared)
Le code utilisé par le **Web** et les futurs clients potentiels vit dans `packages/`.

---

## 2. Structure du Monorepo

```
milo/
├── apps/
│   └── web/          # Application Principale (Next.js - Admin & User)
├── packages/
│   ├── shared/       # Logique pure (Types, API, Helpers) - SANS React
│   ├── ui/           # Design System (Boutons, Cards) - AVEC React
│   └── config/       # ESLint, TSConfig
```

---

## 3. Détail : Application Mobile (`apps/mobile`)

Nous utilisons **Expo Router**. La structure suit le routing, mais avec une colocation forte.

```
apps/mobile/
├── src/
│   ├── app/                  # ROUTING (Expo Router)
│   │   ├── (tabs)/
│   │   │   ├── home/
│   │   │   │   ├── index.tsx         # Page d'accueil
│   │   │   │   └── components/       # 📍 COLOCATION
│   │   │   │       ├── HomeHeader.tsx  # Uniquement pour Home
│   │   │   │       └── DailyTips.tsx
│   │   │   └── sport/
│   │   │       ├── index.tsx
│   │   │       ├── _layout.tsx
│   │   │       └── components/
│   │   │           └── ScoreCard.tsx
│   │   └── _layout.tsx
│   │
│   ├── features/             # LOGIQUE MÉTIER & COMPOSANTS RÉUTILISABLES
│   │   ├── auth/             # Login, Register
│   │   ├── sport/            # Calculs, Hooks globaux sport
│   │   │   ├── hooks/
│   │   │   └── utils/
│   │   └── encyclopedia/     # Ranks, NATO
│   │
│   └── shared/               # UI GLOBALE (si pas dans packages/ui)
│       └── components/       # Layouts génériques
```

---

## 4. Détail : Application Web (`apps/web`)

Nous utilisons **Next.js (App Router)**.

```
apps/web/
├── app/                      # ROUTING (Next.js 15)
│   ├── (auth)/
│   │   └── login/
│   │       ├── page.tsx
│   │       └── LoginForm.tsx   # 📍 COLOCATION (Formulaire spécifique)
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Dashboard Home
│   │   └── users/
│   │       ├── page.tsx
│   │       └── components/     # 📍 COLOCATION
│   │           ├── UserTable.tsx
│   │           └── UserActions.tsx
│   └── layout.tsx
│
├── lib/                        # CONFIGURATION (Supabase, Utils Web)
│   └── supabaseClient.ts
│
└── features/                   # LOGIQUE MÉTIER (Si complexe)
    └── users/
        └── useUserManagement.ts
```

---

## 5. Détail : Code Partagé (`packages/`)

### `packages/shared` (Logique Pure)
C'est le cerveau commun. Pas de React, juste du TypeScript.
```
packages/shared/
├── src/
│   ├── types/          # Types DB (Générés depuis Supabase)
│   │   └── database.types.ts
│   ├── constants/      # Constantes (Ranks, NATO Alphabet)
│   │   └── ranks.ts
│   └── utils/          # Fonctions pures
│       ├── formatting.ts
│       └── mgrs.ts     # Convertisseur LatLong -> MGRS
```

### `packages/ui` (Design System)
C'est le visage commun. Composants React "Dumb" (sans logique métier).
```
packages/ui/
├── src/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── theme.ts        # Couleurs, Polices (Tailwind Config)
```

---

## 6. Résumé des Règles de Décision

1.  **C'est une page ?** -> `apps/web/app/`
2.  **C'est un composant utilisé UNIQUEMENT sur cette page ?** -> `apps/web/app/[page]/components/`
3.  **C'est une logique pure partagée ?** -> `packages/shared/`
4.  **C'est un composant UI générique ?** -> `packages/ui/`
