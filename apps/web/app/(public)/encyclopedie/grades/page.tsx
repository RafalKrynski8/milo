import { createServerClient } from '@/lib/supabase/server';

// Type dérivé de la DB (global)
type Grade = Tables<'ranks'>;

export default async function GradesPage() {
    const supabase = await createServerClient();

    // Fetch real data from Supabase (schema 'ref' via search_path)
    const { data: grades, error } = await supabase
        .from('ranks')
        .select('*')
        .order('order_index');

    if (error) {
        return (
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-hero heading-shadow text-milo-kaki-700 mb-8">
                    Grades Militaires
                </h1>
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Erreur:</strong> {error.message}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-hero heading-shadow text-milo-kaki-700 mb-8">
                Grades Militaires
            </h1>

            <p className="text-lead text-gray-600 mb-8 max-w-2xl">
                Référence complète des grades de la Défense Belge. Classement par catégorie
                (Volontaires, Sous-Officiers, Officiers).
            </p>

            {/* Filter Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-200">
                <button className="px-4 py-2 border-b-2 border-milo-kaki-500 font-semibold text-milo-kaki-700">
                    Tous
                </button>
                <button className="px-4 py-2 text-gray-600 hover:text-milo-kaki-700">
                    Volontaires
                </button>
                <button className="px-4 py-2 text-gray-600 hover:text-milo-kaki-700">
                    Sous-Officiers
                </button>
                <button className="px-4 py-2 text-gray-600 hover:text-milo-kaki-700">
                    Officiers
                </button>
            </div>

            {/* Grades Grid */}
            {grades && grades.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {grades.map((grade) => (
                        <div
                            key={grade.id}
                            className="bg-white p-6 rounded-lg shadow-md border border-milo-sand-500 hover:shadow-lg transition"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-milo-kaki-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl font-bold text-milo-kaki-700">
                                        {grade.abbreviation}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-h3 font-bold text-gray-800">{grade.name}</h3>
                                    <span className="text-sm text-gray-500 capitalize">{grade.category}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
                    Aucun grade disponible pour le moment.
                </div>
            )}
        </div>
    );
}
