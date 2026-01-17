# 🛡️ Security Advisory - Décembre 2025
**Statut:** CRITIQUE (Action Immédiate Requise)
**Composants Affectés:** Next.js (App Router / RSC), React Server Components.

Ce document résume les vulnérabilités critiques découvertes en fin 2025 et les versions **strictement obligatoires** pour le projet Milo.

## 1. Vulnérabilités Identifiées

### A. CVE-2025-66478 (Critical - RCE Risk)
*   **Nature :** Le protocole React Server Components (RSC) permettait à des inputs non fiables d'influencer l'exécution côté serveur.
*   **Risque :** Remote Code Execution (RCE) potentielle.

### B. CVE-2025-55184 (High - Denial of Service)
*   **Nature :** Déni de service via des requêtes RSC mal formées.

### C. CVE-2025-55183 (Medium - Source Code Exposure)
*   **Nature :** Possibilité d'exposer le code source de composants serveur.

## 2. Versions Patches Obligatoires

Pour garantir la sécurité de Milo, nous devons utiliser **au minimum** ces versions :

| Package | Version stable min. | Version Canary min. |
| :--- | :--- | :--- |
| **Next.js 16.x** | `16.0.10` | `16.1.0-canary.19` |
| **Next.js 15.x** | `15.0.7` ou `15.1.11` | `15.6.0-canary.60` |

> *Note : Comme nous partons sur Next.js 16, nous viserons la dernière version stable disponible (actuellement > 16.0.10).*

## 3. Actions Requises

1.  **Installation :** Forcer l'installation des versions patchées.
    ```bash
    npm install next@latest react@latest react-dom@latest
    ```
    *Vérifier dans `package.json` que `next` est bien `>= 16.0.10`.*

2.  **Rotation des Secrets :**
    *   Si le projet avait déjà été déployé (ce qui n'est pas le cas pour Milo actuellement), il aurait fallu changer toutes les variables d'environnement (API Keys, Database URL).
    *   *Pour Milo :* S'assurer que nous n'utilisons que des clés neuves lors du déploiement.

## 4. Outil de Vérification
Vercel a mis à disposition un outil pour vérifier et fixer les versions automatiquement :
```bash
npx fix-react2shell-next
```
Il est recommandé de lancer cette commande en cas de doute sur l'arbre de dépendances.
