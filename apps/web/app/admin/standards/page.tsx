import { createServerClient } from '@/lib/supabase/server';
import StandardsList from './components/StandardsList';

export default async function AdminStandardsPage() {
    const supabase = await createServerClient();

    const { data: standards, error } = await supabase
        .from('physical_standards')
        .select('*')
        .order('test_type', { ascending: true })
        .order('score', { ascending: false });

    if (error) {
        return (
            <div>
                <h1 className="text-title heading-shadow text-milo-kaki-700 mb-4">
                    Gestion des Standards
                </h1>
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Erreur de chargement:</strong> {error.message}
                </div>
            </div>
        );
    }

    return <StandardsList standards={standards || []} />;
}
