# 📱 Expo & Expo Router - Analyse Technique
**Date:** 16 Janvier 2026
**Version:** SDK 54 (Latest)

Expo SDK 54 apporte des changements majeurs, notamment l'alignement avec React 19 et React Native 0.76+.

## 1. Nouveautés SDK 54

### React 19 & React Native 0.76
*   Support officiel de React 18.3+ et préparation pour React 19.
*   **New Architecture** : Fortement recommandée (et parfois requise pour certaines libs comme Reanimated v4).
    *   *Impact Milo :* On doit activer `newArch: true` dans la config Expo pour être "Future-Proof".

### Expo Router 4.0 (Stable)
*   **Native Tabs** : Les onglets ne sont plus juste du JS, mais utilisent les composants natifs UI (Liquid Glass sur iOS).
    *   *Gain :* Look & Feel 100% natif Apple/Android.
*   **Server Middleware** : Possibilité d'avoir du code serveur léger avant les routes (similaire à Next.js middleware).

### SQLite & LocalStorage
*   `expo-sqlite` intègre maintenant une implémentation `localStorage` compatible Web.
*   *Impact Milo :* Très utile pour persister des préférences utilisateur simples sans changer de code entre Web et Mobile.

## 2. Recommandations pour Milo

### Structure de Routing
1.  **Fichier Basé** : `app/(tabs)/_layout.tsx` pour les onglets principaux.
2.  **API Routes** : Expo supporte les API Routes (`app/api/hello+api.ts`).
    *   *Stratégie :* Pour Milo, on privilégiera les appels directs à Supabase depuis le client (pour le Offline), donc peu d'API Routes Expo nécessaires, sauf pour des proxy spécifiques.

### Interface Utilisateur (UI)
*   Utiliser **NativeWind v4**.
*   Pourquoi ? Compatibilité avec Tailwind v4.
*   L'intégration est plus profonde (prop `className` supportée nativement).

### Gestion Offline
*   Utiliser `expo-sqlite` (nouvelle API) comme base locale.
*   Combiner avec une logique de synchronisation (ex: WatermelonDB ou sync custom via Supabase `updated_at`).
