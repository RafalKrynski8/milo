import { createServerClient } from "@/lib/supabase/server";
import CategoryList from "./components/CategoryList";

export default async function EncyclopediaAdminPage() {
    const supabase = await createServerClient();

    const { data: categories, error } = await supabase
        .from('wiki_categories')
        .select('*')
        .order('created_at', { ascending: true });

    if (error) {
        return <div className="p-4 text-red-500">Erreur de chargement: {error.message}</div>;
    }

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-title heading-shadow text-milo-kaki-700">Explorateur PIM</h1>
                    <p className="text-lead text-gray-600 mt-2">Gérez les catégories de l'encyclopédie.</p>
                </div>
            </div>

            <CategoryList categories={categories || []} />
        </div>
    );
}
