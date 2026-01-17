# Analyse du projet Milo (janvier 2026)

## 1) Resume executif
Le projet Milo est une web app Next.js 16 (App Router) integree a Supabase, organisee en monorepo Turbo + pnpm. L'analyse MCP Supabase confirme que la base en production contient deja les schemas `public`, `app` et `game` avec les tables wiki + gamification, mais certaines policies RLS bloquent les ecritures et les lectures publiques. Le plus gros risque aujourd'hui est le decalage entre la DB reelle et les migrations locales, ce qui peut casser le dev local ou les deploiements.  
Contexte usage: application mono-utilisateur pour l'instant, avec possible ouverture future.

## 2) Architecture et structure
- Monorepo: Turbo + pnpm workspaces.
- Apps:
  - `apps/web`: Next.js 16, React 19, Tailwind v4.
  - L'app mobile est mentionnee dans la doc mais absente du repo.
- Packages:
  - `@milo/shared`: logique pure TS (client Supabase genere, types).
  - `@milo/ui`: styles globaux et tokens de design.
  - `@milo/config`: ESLint / TS configs partagees.

## 3) Fonctionnel actuel cote web
- Pages publiques: Accueil, Encyclopedie, Standards, Outils, Academy.
- Dashboard authentifie avec elements de gamification.
- Zone admin pour editions (encyclopedie, grades, standards).

## 4) Authentification et acces
- Supabase SSR + middleware de session.
- Protection de `/dashboard` et `/admin`.
- Redirection automatique depuis `/login` si deja connecte.

## 5) Base de donnees / Supabase (etat reel via MCP)
- Schemas observes: `public`, `app`, `game`.
- Tables et volumes:
  - `public.profiles` (3), `public.ranks` (18), `public.physical_standards` (6), `public.kit_templates` (0)
  - `public.wiki_categories` (1), `public.wiki_articles` (9)
  - `app.performances` (0)
  - `game.user_progress` (0), `game.activity_log` (0)
- RLS activee sur toutes les tables.
- Enums presents: `user_role`, `rank_category`, `gender_code`.

## 6) Constatations techniques notables (MCP)
1. **Decalage migrations vs prod**: la base Supabase contient `game.*` et `public.wiki_*`, mais la migration locale ne les declare pas. Risque de drift entre environnements.
2. **RLS game bloque les ecritures**: `game.user_progress` et `game.activity_log` n'ont que des policies SELECT. Or `addXP` fait des insert/update => ca echouera avec la cle anon.
3. **Encyclopedie non publique**: policies `wiki_*` exigent `auth.role() = 'authenticated'` pour la lecture. Les pages publiques ne verront rien en mode anon.
4. **Profiles trop ouverts**: policy "Profiles are viewable by everyone" expose toutes les fiches (OK en solo, risqué plus tard).
5. **Avertissements securite Supabase**: fonctions avec search_path mutable, protection mots de passe fuitee desactivee.
6. **Avertissements perf**: FKs non indexes, policies multiples permissives, RLS init plan (non bloquant en petite echelle).

---

# Recommandations pragmatiques (mode mono-utilisateur)

## Priorite 0 - pour que tout marche en solo
1. **Synchroniser la DB locale avec la prod**
   - Generer une migration qui ajoute `game.*` et `public.wiki_*` en local (ou importer un schema a jour).
2. **Debloquer la gamification**
   - Ajouter des policies INSERT/UPDATE sur `game.user_progress` et `game.activity_log` pour l'utilisateur courant.
3. **Decider l'acces public**
   - Si tu veux une encyclopedie accessible sans login, autoriser SELECT anon sur `wiki_*` quand `published = true`.
   - Sinon, forcer le login et afficher un message clair sur les pages publiques.

## Priorite 1 - hygiene utile mais pas urgente
4. **Geler les versions npm**
   - Remplacer les `latest` par des versions fixes pour eviter les surprises.
5. **Aligner la doc**
   - Mettre a jour le README (routes reelles, modules existants).
6. **Limiter `profiles`**
   - Supprimer "Profiles are viewable by everyone" si tu prevois d'ouvrir a d'autres plus tard.

## Plus tard (si ouverture publique)
7. **Securite Supabase**
   - Fixer le `search_path` des fonctions et activer la protection de mots de passe fuitees.
8. **Perf**
   - Indexer les FKs (`wiki_articles.category_id`, `wiki_articles.author_id`, `activity_log.user_id`).
9. **RLS robuste**
   - Optimiser les policies avec `(select auth.uid())` et supprimer les doublons permissifs.

---

# Prochaines actions proposees (si tu veux que je le fasse)
1. Creer une migration locale alignee sur la base Supabase (game + wiki).
2. Ajouter les policies RLS pour la gamification (insert/update) et definir l'acces public wiki.
3. Geler les versions dans les `package.json`.
4. Nettoyer les policies `profiles`.

Dis-moi par quoi tu veux commencer, je peux appliquer les changements directement.
