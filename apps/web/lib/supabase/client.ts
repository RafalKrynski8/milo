import { createBrowserClient as createSupabaseBrowserClient } from '@supabase/ssr';

/**
 * Client Component Client
 * Singleton instance pour le navigateur
 */
export function createBrowserClient() {
    return createSupabaseBrowserClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}
