import { createServerClient } from '@/lib/supabase/server';
import GradesList from './components/GradesList';

export default async function AdminGradesPage() {
    const supabase = await createServerClient();

    // Fetch real data from Supabase
    const { data: grades, error } = await supabase
        .from('ranks')
        .select('*')
        .order('order_index');

    if (error) {
        return (
            <div>
                <h1 className="text-title heading-shadow text-milo-kaki-700 mb-4">
                    Gestion des Grades
                </h1>
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Erreur de chargement:</strong> {error.message}
                </div>
            </div>
        );
    }

    return <GradesList grades={grades || []} />;
}
