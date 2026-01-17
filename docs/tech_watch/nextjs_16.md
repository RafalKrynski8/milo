# ⚡ Next.js 16 & 16.1 - Analyse Technique
**Date:** 16 Janvier 2026
**Version:** 16.1 (Canary/Stable)

Ce document résume les nouveautés de Next.js 16 à intégrer dans le projet Milo.

## 1. Nouveautés Majeures

### Cache Components (`"use cache"`)
*   **Concept :** Directive explicite pour mettre en cache des composants, pages ou fonctions.
*   **Changement :** Le caching est désormais **opt-in** (activé à la demande) pour le code dynamique, contrairement aux versions précédentes où c'était souvent implicite.
*   **Configuration :**
    ```typescript
    // next.config.ts
    const nextConfig = {
      experimental: {
        cacheComponents: true, // Ou option stable si dispo
      }
    };
    ```
*   **Usage :**
    ```typescript
    "use cache"
    export default async function Page() {
      // ...
    }
    ```

### Turbopack Stable & Caching
*   Le cache du système de fichiers pour Turbopack (`next dev`) est stable et activé par défaut.
*   **Gain :** Redémarrages serveur beaucoup plus rapides (jusqu'à 10x).

### `proxy.ts` (Remplacement de `middleware.ts`)
*   **Evolution :** `middleware.ts` est déprécié pour les usages Node.js.
*   **Nouveau Standard :** Utiliser `proxy.ts` à la racine.
*   **Runtime :** Node.js uniquement (pas Edge), ce qui simplifie l'accès aux APIs Node (FS, DB locales).
*   **Exemple :**
    ```typescript
    // proxy.ts
    import { NextRequest, NextResponse } from 'next/server';

    export default function proxy(request: NextRequest) {
      if (request.nextUrl.pathname === '/admin') {
        // Logique proxy
      }
    }
    ```

## 2. Dev Experience (DX)

*   **Debugging :** `next dev --inspect` permet d'attacher un debugger Node.js directement.
*   **Bundle Analyzer :** Nouvelle commande `npx next experimental-analyze` pour visualiser la taille des bundles via une UI interactive.

## 3. Recommandations pour Milo

1.  Activer **Turbopack** pour le développement local (`next dev --turbo`).
2.  Adopter `proxy.ts` dès le départ au lieu de `middleware.ts` pour éviter une dette technique immédiate.
3.  Utiliser la directive `"use cache"` stratégiquement pour les données "lourdes" (ex: Encyclopédie) mais garder le reste dynamique (Off-line first géré côté client).
