import { createClient } from '@supabase/supabase-js';
import type { Database } from '../database.types';

// We export a generic client factory.
// In Next.js, you might pass the process.env directly.
// In Expo, you might pass the Expo constants.

export const createMiloClient = (supabaseUrl: string, supabaseAnonKey: string) => {
    return createClient<Database>(supabaseUrl, supabaseAnonKey);
};

export type MiloClient = ReturnType<typeof createMiloClient>;
