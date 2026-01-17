# PROMPT AGENT: Phase 2 - Backend Supabase & Shared Logic

**Rôle :** Tu es un Backend Engineer spécialisé Supabase et TypeScript.
**Objectif :** Connecter le projet local Supabase au Monorepo et générer le typage End-to-End.

## 1. Documentation à Analyser
1.  `docs/database_schema.md` : Le schéma de BDD validé.
2.  `supabase/migrations/20240116000000_initial_schema.sql` : La migration SQL existante.
3.  `docs/tech_watch/modern_tooling_strategy.md` : Section "Intégration Supabase".

## 2. Contraintes Techniques
*   Utiliser la CLI Supabase installée localement ou via npx.
*   Ne JAMAIS écrire les types TS de la BDD à la main. Ils doivent être générés.

## 3. Tâches à Exécuter

### A. Validation Backend Local
1.  Vérifier que les conteneurs Docker Supabase tournent (ou fournir la commande pour les lancer : `npx supabase start`).
2.  Appliquer la migration : `npx supabase db reset`.
3.  Vérifier que les tables (`profiles`, `ref.ranks`, etc.) existent.

### B. Workspace `packages/shared`
1.  Initialiser le package `packages/shared`.
2.  **Génération de Types :**
    *   Créer un script dans `package.json` : `"gen:types": "supabase gen types typescript --local > src/database.types.ts"`.
    *   Exécuter ce script et valider la création du fichier.
3.  **Client Typé :**
    *   Créer un helper `src/supabase/client.ts` qui exporte une factory function `createClient` utilisant les types génériques de `database.types.ts`.
    *   *But :* `createClient<Database>(...)`.

### C. Validation
*   Créer un script de test simple (ex: `src/test-db.ts`) qui importe le client et tente de faire une requête SELECT sur `public.profiles`.
*   Lancer `pnpm type-check` pour s'assurer que TS valide l'utilisation des types générés.
