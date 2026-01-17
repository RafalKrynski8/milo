import { createMiloClient } from "@milo/shared/src/supabase/client";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createMiloClient(supabaseUrl, supabaseKey);
