# 🗄️ Architecture de Base de Données - Projet Milo
**Version:** 1.1 (Web Alignment)
**Date:** 16 Janvier 2026
**Basé sur:** [Cahier des Charges](./cahier_des_charges.md)

Ce document décrit le schéma de base de données optimal pour l'application Milo, en respectant les principes de scalabilité, sécurité (RLS) et Offline-First.

---

## 1. Principes Fondamentaux (Appliqués)

2.  **Identité Forte** : Utilisation exclusive de `UUIDv4` pour les clés primaires.
3.  **Snake Case** : Convention de nommage `snake_case` pour tout (tables, colonnes).
4.  **RLS Strict** : "Deny All" par défaut. Accès explicite via politiques.

---

## 2. Structure des Schémas

*   `auth`: Géré par Supabase (Utilisateurs, Sessions).
*   `public`: Tables exposées (Profils, Grades, Standards).
*   `game`: Système de Gamification (XP, Progress).
*   `ref`: (Legacy/Réservé) Données de référence statiques.

---

## 3. Définition des Tables

### A. Gestion des Utilisateurs (`public`)

La table `profiles` étend `auth.users`. Elle est publique (au sens schéma) pour faciliter les jointures, mais protégée par RLS.

**Table : `public.profiles`**
*   `id` (uuid, PK): Référence `auth.users.id` (ON DELETE CASCADE).
*   `email` (text): Copie de `auth.users.email` (pour affichage rapide).
*   `role` (text): Enum 'candidate', 'soldier', 'admin' (Défaut: 'candidate').
*   `rank_id` (uuid): FK vers `ref.ranks`.
*   `unit` (text): Unité d'appartenance (ex: '2 Cdo').
*   `onboarding_completed` (boolean): Pour UX.
*   `created_at` (timestamptz).
*   `updated_at` (timestamptz).

### B. Données de Référence & Standards (`public`)

Ces données sont stockées dans le schéma `public` pour être facilement accessibles par tous les utilisateurs authentifiés.

**Table : `public.ranks` (Grades)**
*   `id` (uuid, PK).
*   `name` (text): Ex: 'Premier Sergent-Major'.
*   `abbreviation` (text): Ex: '1SM'.
*   `category` (text): Enum 'volunteer', 'nco', 'officer'.
*   `image_url` (text): URL vers le bucket Storage.
*   `order_index` (int): Pour le tri.

**Table : `public.physical_standards` (Barèmes Sport)**
*   `id` (uuid, PK).
*   `test_type` (text): 'run_2400', 'pullups', 'situps'.
*   `gender` (text): 'M', 'F', 'X'.
*   `age_min` (int).
*   `age_max` (int).
*   `performance_value` (float): Nombre de reps ou temps.
*   `score` (int): Note sur 20.

**Table : `public.wiki_articles` (Encyclopédie)**
*   `id` (uuid, PK).
*   `title` (text).
*   `slug` (text, unique).
*   `content` (text).
*   `category_id` (uuid, FK).
*   `published` (boolean).

### C. Gamification (`game`)

Stocke la progression et l'engagement de l'utilisateur.

**Table : `game.user_progress`**
*   `user_id` (uuid, FK `public.profiles`, PK).
*   `xp_total` (int).
*   `level` (int).
*   `streak_current` (int).
*   `streak_max` (int).
*   `last_activity_date` (timestamptz).

**Table : `game.activity_log`**
*   `id` (uuid, PK).
*   `user_id` (uuid, FK).
*   `activity_type` (text).
*   `xp_earned` (int).
*   `metadata` (jsonb).
*   `created_at` (timestamptz).

---

## 4. Sécurité (Row Level Security)

Les policies sont appliquées immédiatement.

### Policies pour `public.profiles`
*   `SELECT`: Public (ou Authenticated, selon besoin de confidentialité).
*   `UPDATE`: `auth.uid() = id` (L'utilisateur modifie son propre profil).
*   `INSERT`: Trigger sur `auth.users` (automatique à l'inscription).

### Policies pour `game.*` & `public.profiles` (Droit d'accès)
*   **Propriété** : `auth.uid() = user_id` (ou `id`). Un utilisateur ne voit que ses propres progrès.
*   **Lecture Seule** : Les tables `ranks`, `standards` et `wiki` sont en `SELECT` pour tous les comptes authentifiés.
*   **Admin Only** : Toute modification des tables de référence est réservée au rôle `admin`.

---

## 5. Offline & Sync (Futur)

L'architecture "Offline-First" avec WatermelonDB est envisagée pour une future application mobile, mais le focus actuel est une **Progressive Web App (PWA)** performante avec mise en cache via Service Workers.
