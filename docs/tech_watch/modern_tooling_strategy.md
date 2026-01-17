# 🛠️ Stratégie Outillage Moderne & Intégration Supabase
**Projet:** Milo
**Date:** 16 Janvier 2026

Ce document définit les standards "Bleeding Edge" pour l'outillage et l'intégration de la base de données dans le Monorepo.

## 1. ESLint & Prettier : L'Ère du "Flat Config"

Nous abandonnons les anciens fichiers `.eslintrc` pour le nouveau standard **Flat Config** (`eslint.config.mjs`).

### A. Structure dans le Monorepo
Nous allons utiliser un package de configuration partagé `packages/config`.

```
packages/config/
├── eslint/
│   ├── base.js           # Règles JS/TS de base
│   ├── next.js           # Règles Next.js (Core Web Vitals)
│   └── react.js          # Règles React (Hooks, etc.)
└── package.json
```

### B. Configuration Type (`eslint.config.mjs`)
Dans chaque application (`apps/web`, `apps/mobile`), nous importerons ces configurations :

```javascript
// apps/web/eslint.config.mjs
import { nextConfig } from "@milo/config/eslint/next";

export default [
  ...nextConfig,
  {
    rules: {
      "no-console": "warn",
      "react/no-unescaped-entities": "off"
    }
  }
];
```

### C. Prettier
Intégré directement dans le pipeline ESLint pour éviter les conflits, mais avec un `.prettierrc` à la racine pour les éditeurs (VSCode).
*   **Settings recommandés :** `semi: true`, `singleQuote: false`, `tabWidth: 2`, `printWidth: 100`.

## 2. TypeScript : Rigueur & Partage

### A. TSConfigs Partagés
Dans `packages/config/tsconfig/` :
*   `base.json` : `strict: true`, `skipLibCheck: true`, `forceConsistentCasingInFileNames: true`.
*   `nextjs.json` : Hérite de `base.json` + settings Next.js.
*   `react-native.json` : Hérite de `base.json` + settings Expo.

### B. Usage
Chaque `tsconfig.json` d'app étendra ces bases :
```json
{
  "extends": "@milo/config/tsconfig/nextjs.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./app/*"]
    }
  }
}
```

## 3. Intégration Supabase (End-to-End Type Safety)

L'objectif est d'avoir une **tuyauterie typée de bout en bout**, de la base de données PostgreSQL jusqu'au composant React.

### A. Génération de Types Automatique
Nous n'écrivons PAS les types manuellement. Nous les générons depuis le schéma SQL.

**Flux :**
1.  Modification DB (Migration SQL).
2.  Commande : `npx supabase gen types typescript --local > packages/shared/src/database.types.ts`
3.  **Résultat :** Le fichier `database.types.ts` contient les définitions exactes de vos tables (`public`, `ref`, `app`).

### B. Le Client Supabase Typé
Dans `packages/shared`, nous exportons un helper pour créer des clients typés.

```typescript
// packages/shared/src/supabase/client.ts
import { createClient } from '@supabase/supabase-js';
import { Database } from '../database.types';

// Client Web & Mobile (Usage générique)
export const createMiloClient = (url: string, key: string) => 
  createClient<Database>(url, key);
```

### C. Usage dans les Apps

**Dans Next.js (Server Actions) :**
```typescript
import { createClient } from '@/utils/supabase/server';
import { Database } from '@milo/shared'; // On importe le type partagé

export async function getUser() {
  const supabase = createClient(); // Automatiquement typé <Database>
  const { data } = await supabase.from('profiles').select('*');
  // data est typé ! data[0].rank_id existe, data[0].toto n'existe pas.
}
```

**Dans Expo (Mobile) :**
Même logique, mais avec le client initialisé pour AsyncStorage.

## 4. Workflows & Commandes (Turbo)

Le `package.json` racine orchestrera tout cela via Turbo :

*   `pnpm lint` : Lance le linting sur tout le monorepo (mis en cache par Turbo).
*   `pnpm type-check` : Vérifie TS partout.
*   `pnpm format` : Lance Prettier.
*   `pnpm gen:types` : Regenère les types Supabase dans `packages/shared`.

---
**Conclusion :**
Avec cette stack, si vous changez le nom d'une colonne dans Supabase, le CI/CD échouera (via `type-check`) tant que le code Frontend n'est pas mis à jour. C'est la garantie de robustesse ultime.
