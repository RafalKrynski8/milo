import { createServerClient } from '@/lib/supabase/server';

// Type dérivé de la DB (global)
type PhysicalStandard = Tables<'physical_standards'>;

export default async function StandardsPage() {
    const supabase = await createServerClient();

    // Fetch real data from Supabase (schema 'ref' via search_path)
    const { data: standards, error } = await supabase
        .from('physical_standards')
        .select('*')
        .order('test_type');

    if (error) {
        return (
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-hero heading-shadow text-milo-kaki-700 mb-8">
                    Standards Physiques SOF/Para
                </h1>
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Erreur:</strong> {error.message}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-hero heading-shadow text-milo-kaki-700 mb-6 md:mb-8">
                Standards Physiques SOF/Para
            </h1>

            <p className="text-lead text-gray-600 mb-8 max-w-2xl">
                Tableaux officiels des scores pour les forces spéciales et parachutistes.
                Basés sur la brochure SOF officielle.
            </p>

            {/* Standards Table */}
            {standards && standards.length > 0 ? (
                <div className="bg-white rounded-xl shadow-lg overflow-hidden overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-milo-kaki-500 text-white">
                            <tr>
                                <th className="px-6 py-4 text-left font-bold">Test</th>
                                <th className="px-6 py-4 text-left font-bold">Genre</th>
                                <th className="px-6 py-4 text-left font-bold">Valeur</th>
                                <th className="px-6 py-4 text-left font-bold">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {standards.map((standard) => (
                                <tr
                                    key={standard.id}
                                    className="border-b border-gray-200 hover:bg-milo-kaki-50 transition"
                                >
                                    <td className="px-6 py-4 font-semibold text-gray-800">{standard.test_type}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${standard.gender === 'M'
                                            ? 'bg-blue-100 text-blue-700'
                                            : standard.gender === 'F'
                                                ? 'bg-pink-100 text-pink-700'
                                                : 'bg-gray-100 text-gray-700'
                                            }`}>
                                            {standard.gender}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-green-600 font-mono">{standard.performance_value}</td>
                                    <td className="px-6 py-4 text-orange-600 font-mono">{standard.score}/20</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
                    Aucun standard physique disponible pour le moment.
                </div>
            )}

            {/* PIM Tests Section */}
            <div className="mt-12">
                <h2 className="text-title heading-shadow text-milo-kaki-700 mb-6">
                    Tests PIM (Éliminatoires)
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
                        <h3 className="text-h3 font-bold mb-3">Endurance</h3>
                        <p className="text-gray-600">8km en moins de 44 minutes</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                        <h3 className="text-h3 font-bold mb-3">Natation</h3>
                        <p className="text-gray-600">100m ininterrompu</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                        <h3 className="text-h3 font-bold mb-3">Force</h3>
                        <p className="text-gray-600">Pull-ups (min 6x), Toes to Bar (min 1x), Sit-ups (min 35x)</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
                        <h3 className="text-h3 font-bold mb-3">Audace</h3>
                        <p className="text-gray-600">Saut sur tapis & Équilibre (Poutre 5m)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
