# Supabase (Cloud-first)

Ce projet fonctionne principalement avec la base Supabase **cloud**. Le local est optionnel.

## Utilisation Cloud (recommandee)
1. Renseigne les variables dans `apps/web/.env.local` :
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

2. (Optionnel) Regenerer les types depuis le cloud :
   ```bash
   pnpm --filter @milo/shared gen:types
   ```

## 🔐 Devenir Admin (cloud)
Pour gerer les donnees (ranks, standards, wiki), utilise le SQL Editor dans Supabase Studio :
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'your-email@example.com';
```

## Local (optionnel)
Si tu veux un environnement offline :
```bash
supabase start
supabase stop
supabase db reset
```
