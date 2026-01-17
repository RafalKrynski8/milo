import { createServerClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CategoryArticlesPage({ params }: { params: { categoryId: string } }) {
    const supabase = await createServerClient();
    const { categoryId } = await params;

    // Fetch Category details
    const { data: category, error: catError } = await supabase
        .from('wiki_categories')
        .select('*')
        .eq('id', categoryId)
        .single();

    if (catError || !category) {
        notFound();
    }

    // Fetch Articles
    const { data: articles, error: artError } = await supabase
        .from('wiki_articles')
        .select('*')
        .eq('category_id', categoryId)
        .order('title', { ascending: true });

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <Link href="/admin/encyclopedie" className="text-sm text-gray-500 hover:text-black mb-2 inline-block">
                        ← Retour aux catégories
                    </Link>
                    <h1 className="text-title heading-shadow text-milo-kaki-700 flex items-center gap-3">
                        <span className="opacity-50 text-2xl">📂</span> {category.title}
                    </h1>
                    <p className="text-lead text-gray-600 mt-2">{category.description || "Gérez les articles de cette section."}</p>
                </div>
                <Link
                    href={`/admin/encyclopedie/${category.id}/new`}
                    className="px-4 py-2 bg-milo-kaki-500 text-white rounded-lg hover:bg-milo-kaki-600 transition"
                >
                    + Nouvel Article
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-stone-50 border-b border-stone-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-700">Titre</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Slug</th>
                            <th className="px-6 py-4 font-semibold text-gray-700">Statut</th>
                            <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {articles && articles.length > 0 ? (
                            articles.map((article) => (
                                <tr key={article.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        <Link href={`/admin/encyclopedie/articles/${article.id}`} className="hover:underline">
                                            {article.title}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">{article.slug}</td>
                                    <td className="px-6 py-4">
                                        {article.published ? (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Publié
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                Brouillon
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`/admin/encyclopedie/articles/${article.id}`}
                                            className="text-milo-kaki-600 hover:text-milo-kaki-800 font-medium text-sm"
                                        >
                                            Éditer
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-gray-500 italic">
                                    Aucun article dans cette catégorie pour le moment.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
