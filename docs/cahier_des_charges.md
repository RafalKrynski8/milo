# Cahier des Charges - Projet Milo
**Version:** 1.1 (Enrichie - Données Officielles)
**Date:** 16 Janvier 2026
**Statut:** Validé pour implémentation

---

## 1. Contexte et Vision
Le projet **Milo** vise à développer une "Super-App" compagnon pour le personnel de la Défense Belge (et les candidats), agissant comme un point de référence unique pour la carrière, le terrain, et l'entraînement.
Le projet **Milo** vise à développer une plateforme éducative et de gamification pour le personnel de la Défense Belge (et les candidats).
L'approche actuelle est **"Web-First"**, accessible sur desktop et mobile via navigateur.

### Public Cible
*   **Candidats (Recrues) :** Préparation physique, révision des grades/infos, jeux cognitifs.
*   **Soldats d'Active :** Suivi de carrière et révisions.

---

## 2. Périmètre Fonctionnel (Scope)

### Module 1 : Performance & Santé (Physique)
*Objectif : Préparation aux standards SOF et maintien de la condition opérationnelle.*

#### Fonctionnalités :
*   **Calculateurs Biomêtriques :** BMI, ORPO (Standards Défense).
*   **Standards Officiels (Intégrés) :**
    *   **Tableaux de Scores SOF/Para** (Source : *Brochure SOF*):
        *   **Tapis Roulant (Course) :** 20/20 = 22'30" (16.2 km/h). Min 7/20 = 11'00" (12.3 km/h).
        *   **Pull-ups :** 20/20 = 16 reps. Exclusion = 2 reps. (Strict : menton au-dessus barre).
        *   **Push-ups (Pompages) :** 20/20 = 25 reps. (Note: Semble bas, vérifier si strict/lesté, ou standard recrue).
        *   **Side Bridges :** Max > 2'00" (Homme) / 1'50" (Femme).
    *   **Tests de Passage PIM (Éliminatoires) :**
        *   **Endurance :** 8km < 44 min.
        *   **Natation :** 100m ininterrompu.
        *   **Force :** Pull-ups (min 6x), Toes to Bar (min 1x), Sit-ups (min 35x).
        *   **Audace :** Saut sur tapis & Équilibre (Poutre 5m).
### Module 1.5 : Gamification (Nouveau)
*Objectif : Engager l'utilisateur et ludifier l'apprentissage.*

#### Fonctionnalités :
*   **XP & Niveaux :** Gagner de l'expérience en lisant des articles ou réussissant des tests.
*   **Streaks (Séries) :** Encourager la régularité (connexion journalière).
*   **Leaderboard :** Classement (Futur).
*   **Cognitive Games :** Jeux de mémoire et de logique (ex: mémorisation de grades, calcul mental rapide).

### Module 2 : Encyclopédie (Knowledge Core)
*Objectif : Référence rapide 'Poche' toujours accessible.*

#### Contenu :
*   **Grades & Distinctions :** Liste complète avec visuels (SVG/Images).
*   **Alphabet NATO & Procédures Radio :** Lexique standard.
*   **Valeurs & Mindset :** "Never Give Up", Esprit de corps, Intégrité (Extrait Manuel SOF).
*   **Histoire :** Régiment Para-Cdo (Origines 1947, Marche-les-Dames).

### Module 3 : Outils de Terrain (Futur / Mobile)
*Objectif : Utilitaires "Vie en campagne". (Suspendu en attente app mobile).*

#### Fonctionnalités (Prévues):
*   **Checklists Dynamiques.**
*   **Convertisseur MGRS.**

### Module 4 : Administration & Carrière
*Objectif : Alléger la charge mentale administrative.*

#### Fonctionnalités :
*   **Compteur de Jours :** Suivi des jours de Service / Camp / Opération (Calcul récup/paiement).
*   **Inventaire Matériel :** Liste des équipements perçus (Numéros de série).

---

## 3. Spécifications Techniques

### Architecture (Tech Stack)
*   **Web App :** **Next.js 16 (App Router)**.
    *   **UI :** React 19, Tailwind CSS v4.
    *   **Auth :** Supabase Auth (SSR).
    *   **Database :** Supabase (PostgreSQL) + RLS.
    *   **Game Engine :** Logique serveur pour l'attribution d'XP.

*   **Mobile App :** *(Suspendu)* - Prévu en React Native / Expo pour plus tard.
    *   Gestion du contenu Encyclopédie (CMS pour l'admin).

### Contraintes & Sécurité
1.  **UX Premium :** Utilisation de composants modernes (Glassmorphism, Animations) pour séduire les recrues.
2.  **Sécurité des Données :** Aucune donnée sensible (Opérationnelle/Classifiée) ne transite. Uniquement données personnelles ou TTPs (Techniques/Tactiques) génériques/publiques.
3.  **Performance :** Démarrage < 2s.

---

## 4. Roadmap (Phasage)

### Phase 1 : Initialisation (En cours)
*   [x] Analyse des besoins & PDFs.
*   [x] Cahier des charges validé.
*   [x] Setup Monorepo (Turbo, Expo, Next.js).
*   [x] Config Supabase (Local dev).

### Phase 2 : MVP (Candidat Focus)
*   [ ] Module "Knowledge" (Grades, NATO).
*   [ ] Module "Sport" (Tables de reference SOF).
*   [ ] Module "Checklist" (Liste PIM).

### Phase 3 : V1 (Soldat Focus)
### Phase 3 : Gamification & V1
*   [ ] Système XP / Levels.
*   [ ] Jeux Cognitifs (Dev en cours).

### Phase 4 : Futur Mobile
*   [ ] Outils MGRS Offline.
*   [ ] Sync Database locale.

---
*Ce document sert de référence contractuelle pour le développement.*
