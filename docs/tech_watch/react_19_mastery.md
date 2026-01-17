# ⚛️ React 19 & React Server Components (RSC) - Analyse
**Date:** 16 Janvier 2026
**Version:** React 19.2 (Stable)

React 19 change la donne pour la gestion des formulaires et la sécurité serveur.

## 1. Nouveautés Clés : "Actions"
La gestion des formulaires devient native et simple (plus de `useState` pour les champs).

### `useActionState` (Nouveau Hook)
Gère automatiquement l'état pending et le retour d'une action serveur.
```tsx
// Server Action (server/actions.ts)
"use server"
export async function updateProfile(prevState: any, formData: FormData) {
  const name = formData.get("name");
  await db.update({ name });
  return { message: "Success" };
}

// Client Component (ProfileForm.tsx)
"use client"
import { useActionState } from "react";
import { updateProfile } from "./actions";

export function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateProfile, null);
  
  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      {state?.message}
    </form>
  );
}
```

### Autres Hooks
*   `useOptimistic` : Pour afficher la nouvelle valeur *avant* que le serveur ne réponde.
*   `useFormStatus` : Pour accéder à l'état `pending` depuis un composant enfant du formulaire.

## 2. React Compiler (Optimisation Auto)
*   **Objectif :** Ne plus jamais écrire `useMemo` ou `useCallback`.
*   **Fonctionnement :** Le compilateur analyse le code et mémoïse tout automatiquement.
*   **Action :** Activer `babel-plugin-react-compiler` dans la config Next.js et Expo.

## 3. Sécurité Critique (RSC)
⚠️ **Vulnérabilités CVSS 7.5+ (Dec 2025)**
Deux failles majeures corrigées en 19.2 :
1.  **Denial of Service (DoS)** : Une requête mal formée pouvait crasher le serveur RSC.
2.  **Source Code Exposure** : Possibilité de lire des fichiers sources via des Server Components non sécurisés.

**✅ Solution :** Toujours utiliser les versions patchées :
*   `next` >= 15.1.11
*   `react` >= 19.0.0
*   `react-dom` >= 19.0.0

## 4. Recommandations pour Milo

1.  **Formulaires :** Utiliser exclusivement les **Server Actions** et `useActionState` pour tous les formulaires (Login, Mise à jour profil, Notes). C'est plus propre et ça marche sans JS (si besoin).
2.  **Sécurité :** Vérifier scrupuleusement les versions dans `package.json` (`next` et `react`).
3.  **Compiler :** Activer le React Compiler dès le début (`next.config.js`).
