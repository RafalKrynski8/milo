# 🎨 Tailwind CSS v4.0 - Analyse Technique
**Date:** 16 Janvier 2026
**Version:** v4.0 (Alpha/Beta/Stable)

Tailwind v4 marque un tournant majeur avec une approche "CSS-First" et un nouveau moteur haute performance.

## 1. Changements Fondamentaux

### Moteur Haute Performance
*   Réécriture complète en Rust/JS optimisé.
*   Builds incrémentaux **100x plus rapides**.
*   Plus besoin de scanner les fichiers de contenu manuellement (détection automatique).

### Configuration "CSS-First"
*   **Disparition de `tailwind.config.js`** (pour la plupart des cas).
*   La configuration se fait directement dans le CSS via la directive `@theme`.
*   **Exemple :**
    ```css
    @import "tailwindcss";

    @theme {
      --font-display: "Satoshi", "sans-serif";
      --color-primary: oklch(0.85 0.1 100);
      --breakpoint-3xl: 1920px;
    }
    ```

### Variables CSS Nativement
*   Toutes les valeurs de thème (couleurs, espacements) sont exposées comme variables CSS natives (`--color-blue-500`, `--spacing-4`).
*   Facilite l'intégration avec d'autres libs UI ou l'animation inline.

## 2. Installation Simplifiée

Plus de plugins PostCSS complexes.
```bash
npm i tailwindcss @tailwindcss/postcss
```
Dans `vite.config.ts` ou `next.config.js`, l'intégration est souvent native ou via un plugin unique.

## 3. Recommandations pour Milo (Monorepo)

### Architecture "Shared UI"
Puisque nous voulons une UI globale partagée (`packages/ui`), l'approche v4 simplifie les choses :
1.  Créer un fichier CSS global dans `packages/ui` (ex: `design-system.css`) qui contient les `@theme` et `@import "tailwindcss"`.
2.  Importer ce fichier CSS dans `apps/web/app/globals.css`.
3.  Pour **Expo (Native)** : Tailwind v4 génère du CSS standard. Pour React Native, nous aurons besoin de **NativeWind v4** (qui est aligné sur Tailwind v4).
    *   *Attention :* Vérifier la compatibilité NativeWind v4 avec Tailwind v4 (souvent en beta conjointe).

### Action
*   Utiliser la syntaxe `@theme` pour définir les couleurs "Militaires" (Kaki, Camo, etc.).
*   Ne pas créer de `tailwind.config.js` sauf si strict nécessaire pour des plugins legacy.
