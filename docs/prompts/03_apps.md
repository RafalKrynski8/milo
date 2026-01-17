# PROMPT AGENT: Phase 3 - Applications (Web & Mobile)

**Rôle :** Tu es un "Product Engineer" Fullstack, expert Next.js et React Native (Expo).
**Objectif :** Créer les applications finales qui consomment les packages partagés.

## 1. Documentation à Analyser
1.  `docs/tech_watch/nextjs_16.md` : Spécificités Next.js 16 (Turbopack, Actions).
2.  `docs/tech_watch/expo_latest.md` : Spécificités Expo SDK 54 (Native Tabs, New Arch).
3.  `docs/tech_watch/security_advisory_2025_12.md` : **CRITIQUE** (Versions minimales requises).
4.  `docs/tech_watch/shared_design_system_strategy.md` : Intégration NativeWind v5.

## 2. Contraintes Techniques
*   **Web :** Next.js version **LATEST** (doit respecter le Security Advisory). App Router uniquement.
*   **Mobile :** Expo version **LATEST** (SDK 54+). New Architecture activée.
*   **Style :** Pas de CSS modules. Tailwind CSS v4 partout.

## 3. Tâches à Exécuter

### A. Application Web (`apps/web`)
1.  Initialiser avec `npx create-next-app@latest`.
    *   Options: TS=Yes, Tailwind=Yes, ESLint=Yes, AppRouter=Yes, SrcDir=No.
2.  Nettoyer le boilerplate (supprimer CSS par défaut).
3.  **Intégration Monorepo :**
    *   Importer la config ESLint de `packages/config`.
    *   Connecter le client Supabase de `packages/shared`.
    *   **Style :** Importer `packages/ui/src/styles/global.css` dans le layout racine.
4.  Activer **React Compiler** (experimental/beta) dans `next.config.js`.

### B. Application Mobile (`apps/mobile`)
1.  Initialiser avec `npx create-expo-app@latest`.
2.  Activer `newArch: true` dans `app.json`.
3.  **Configuration NativeWind v5 :**
    *   Suivre la doc pour setup Tailwind v4 + NativeWind babel plugin.
    *   S'assurer qu'il consomme le même `@theme` que le web (via `packages/ui`).
4.  Configurer **Expo Router** avec une structure d'onglets de base (`app/(tabs)`).

### C. Validation Finale "Hello World"
1.  Ajouter une page sur le Web qui affiche "Milo Web - [Version Next.js]".
2.  Ajouter un écran sur Mobile qui affiche "Milo Mobile - [Version Expo]".
3.  Lancer `turbo dev` et vérifier que les deux tournent en // sans erreur.
