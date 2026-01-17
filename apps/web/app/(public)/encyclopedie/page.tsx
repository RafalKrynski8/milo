import { createServerClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function EncyclopediaIndexPage() {
    const supabase = await createServerClient();
    const { data: categories } = await supabase
        .from('wiki_categories')
        .select('*')
        .order('order_index', { ascending: true });

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-hero heading-shadow text-center text-milo-kaki-700 mb-4 px-2">
                Savoir du Soldat
            </h1>
            <p className="text-center text-lead text-gray-600 max-w-2xl mx-auto mb-8 md:mb-12">
                Manuel de référence complet. Culture militaire, tactique, règlements et procédures.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Hardcoded Permanent Section: Grades */}
                <Link href="/encyclopedie/grades" className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition group">
                    <div className="w-12 h-12 bg-milo-kaki-50 rounded-lg flex items-center justify-center mb-4 text-2xl group-hover:bg-milo-kaki-100 transition">
                        🎖️
                    </div>
                    <h3 className="text-h3 font-bold text-gray-800 mb-2">Grades & Hiérarchie</h3>
                    <p className="text-sm text-gray-500">
                        Visualiser les insignes de la composante Terre.
                    </p>
                </Link>

                {/* Dynamic Sections from DB (PIM Manual, etc.) */}
                {categories?.map((cat) => (
                    <Link key={cat.id} href={`/encyclopedie/${cat.slug}`} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition group">
                        <div className="w-12 h-12 bg-milo-kaki-50 rounded-lg flex items-center justify-center mb-4 font-bold text-xl text-milo-kaki-700 group-hover:bg-milo-kaki-100 transition">
                            {/* Icon fallback */}
                            {cat.icon_name === 'book' ? '📖' : cat.title.substring(0, 1)}
                        </div>
                        <h3 className="text-h3 font-bold text-gray-800 mb-2">{cat.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">
                            {cat.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
