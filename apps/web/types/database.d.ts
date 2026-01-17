import type { Database as DatabaseGenerated } from '@milo/shared/src/database.types';

declare global {
    // Type Database global
    type Database = DatabaseGenerated;

    // Helpers pour les tables (maintenant toutes dans public)
    type Tables<T extends keyof Database['public']['Tables']> =
        Database['public']['Tables'][T]['Row'];

    type Inserts<T extends keyof Database['public']['Tables']> =
        Database['public']['Tables'][T]['Insert'];

    type Updates<T extends keyof Database['public']['Tables']> =
        Database['public']['Tables'][T]['Update'];

    // Helpers pour les Enums
    type Enums<T extends keyof Database['public']['Enums']> =
        Database['public']['Enums'][T];
}

export { };
