🏗️ Manifeste Supabase 2025 : Fondations Immuables & Évolution Itérative
Ce guide est conçu pour une base de données qui doit durer, scaler et accepter le changement sans douleur.

1. 🧱 Le Cœur Immuable (Ce qu'on ne change jamais)
Pour qu'un projet n'ait pas besoin de refonte majeure dans 6 mois, ces décisions doivent être prises au Jour 1 et ne jamais changer.

A. L'Identité Absolue (UUID)
Pratique : Chaque table business a une PK id uuid (v4 ou v7).
Pourquoi : Les INTs (1, 2, 3...) posent des conflits de fusion, sont devinables (sécurité), et compliquent le sharding futur.
Règle : id uuid primary key default gen_random_uuid() est la norme.
B. Le Cloisonnement (Architecture par Schémas)
Le défaut public devient une poubelle. Une fois que des permissions sont données sur public, il est difficile de revenir en arrière.

Stratégie :
public : Vraiment public (ex: données exposées à une API externe sans auth).
app (ou nom du projet) : Le cœur de l'application. Tables principales.
auth : Géré par Supabase (ne pas toucher).
extensions : Pour garder le reste propre.
Bénéfice : Vous pouvez refondre le schéma app sans casser les extensions ou les configs systèmes.
C. La Loi de l'Accès (RLS par Défaut)
Pratique : ALTER TABLE x ENABLE ROW LEVEL SECURITY est la première commande après un CREATE TABLE.
Anti-pattern : Se dire "je l'activerai plus tard". C'est la source n°1 de fuites de données.
Architecture RLS : Définissez vos policies basées sur des rôles ou des appartenances (ex: organization_id) dès le début, même si vous n'avez qu'un seul utilisateur pour l'instant.
2. 🔄 L'Évolution Itérative (Scaler sans Migrations douleureuses)
Comment concevoir la DB aujourd'hui pour les fonctionnalités floues de demain ?

A. La Colonne "Flexible" (Le Pattern JSONB)
Ne créez pas de tables pour des fonctionnalités expérimentales.

Mauvais : Créer une table user_settings avec 20 colonnes (theme, notif_email, notif_sms...) dont la moitié sera vide.
Bon : Une colonne metadata ou settings en JSONB dans la table users.
Transition :
Prototypez dans le JSONB.
Quand une clé du JSON devient critique pour des requêtes de performance (JOIN/WHERE), promouvez-la en "vraie" colonne dédiée. C'est le pragmatisme : structure stricte pour le cœur, flexibilité pour le reste.
B. L'API Stable (Views & Functions)
Découplez votre schéma interne de votre API Frontend (Supabase Client).

Problème : Si vous renommez une colonne users.fullname en users.display_name, vous cassez le frontend.
Solution :
Exposez des Vues (create view api_profiles as select ...) à votre frontend.
Si la table change, vous ne faites que mettre à jour la définition de la Vue. Le contrat d'API reste intact.
Utilisez des Fonctions PostgreSQL (RPC) pour les logiques complexes. L'appel supabase.rpc('create_order') ne change pas, même si derrière vous réécrivez tout le SQL.
3. 🚀 Scalabilité & Performance (Préparer le x1000)
A. Indexer les Clés Étrangères (FK)
Postgres ne le fait pas automatiquement.

Règle : Si une colonne finit par _id, elle DOIT avoir un index. Sinon, chaque DELETE parent ou JOIN va scanner toute la table enfant.
B. Timestamps de Traçabilité
Ne supprimez jamais vraiment de la donnée critique (Commandes, Factures).

Pattern : Utilisez deleted_at (timestamptz nullable).
Toutes les requêtes filtrent WHERE deleted_at IS NULL.
Permet le "Undelete" et l'historique d'audit.
C. Le Workflow de Développement (GitOps)
La base de données EST du code.

Local : Tout dev a son propre Supabase local (supabase start).
Migrations : Chaque changement est un fichier SQL horodaté (supabase db diff).
CI/CD : La branche main déploie automatiquement les migrations sur la prod.
Interdit : Modifier le schéma via l'interface web Dashboard en production. C'est la mort du projet à long terme.
4. 📝 Résumé des Commandements 2025
Domaine	Pratique Immuable	Pourquoi ?
ID	UUID v4/v7	Scalabilité, Sharding, Sécurité
Case	snake_case	Standard SQL, évite les erreurs de quote
Date	TIMESTAMPTZ (UTC)	Gestion universelle du temps
Monétaire	INTEGER (cents)	Pas d'erreurs d'arrondi flottant
Structure	Schémas dédiés (app, extensions)	Organisation et Sécurité propre
API	Vues & RPC	Découplage Front/Back, Refactoring facile