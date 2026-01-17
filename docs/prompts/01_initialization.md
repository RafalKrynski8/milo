# PROMPT AGENT: Phase 1 - Initialisation Monorepo & Fondations

**Rôle :** Tu es un Lead Architect spécialisé en Monorepo TypeScript, Turborepo, et Tooling Moderne.
**Objectif :** Initialiser la structure fondamentale du projet Milo.

## 1. Documentation à Analyser (Avant tout code)
Tu dois impérativement lire et comprendre ces fichiers présents dans le projet :
1.  `docs/project_structure.md` : La structure de dossiers cible.
2.  `docs/tech_watch/modern_tooling_strategy.md` : La stratégie ESLint/Prettier/TS.
3.  `docs/tech_watch/shared_design_system_strategy.md` : La stratégie Tailwind v4 / NativeWind v5.
4.  `docs/tech_watch/tailwindcss_v4.md` : Spécificités configuration CSS-first.

## 2. Contraintes Techniques Strictes
*   **Versions :** Utiliser `latest` pour TOUTES les dépendances (Turbo, TypeScript, ESLint, Prettier, Tailwind).
*   **Package Manager :** `pnpm` (à configurer via `packageManager` dans `package.json`).
*   **Config :**
    *   `eslint.config.mjs` (Flat Config) uniquement. Pas de `.eslintrc`.
    *   TypeScript `strict: true` partout.

## 3. Tâches à Exécuter

### A. Racine (Root)
1.  Créer `package.json` (root) avec les scripts Turbo de base (`build`, `dev`, `lint`).
2.  Créer `pnpm-workspace.yaml`.
3.  Créer `turbo.json` configuré pour le cache (inputs/outputs).

### B. Workspace `packages/config`
1.  Créer un package pour partager la config TypeScript (`tsconfig.base.json`, `nextjs.json`, `react-native.json`).
2.  Créer un package pour la config ESLint partagée (exportant des objets de config pour Flat Config).

### C. Workspace `packages/ui` (Design System)
1.  Initialiser un package avec **Tailwind CSS v4** (postcss).
2.  Créer le fichier `src/styles/global.css` utilisant la syntaxe `@theme` pour définir les variables couleurs (Milo Green, Sand, etc.).
3.  Créer le fichier `src/styles/global.css` utilisant la syntaxe `@theme` pour définir les variables couleurs (Milo Green, Sand, etc.).
    *   *Note :* Ce package ne contient QUE du CSS/Tokens. Pas de composants React.

### D. Validation
*   Lancer `pnpm install`.
*   Vérifier qu'il n'y a aucune erreur de peer dependency majeure.
