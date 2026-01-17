import { createServerClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
// Removing external dependency for now to ensure build stabilizes.
// Checking package.json via list modules would be ideal but assumed from context of "Rich Content" requirement.
// Actually, standard approach without extra deps is just whitespace-pre-wrap for simple text or dangerousHtml.
// Given "Rich Aesthetics" requirement, I'll use a simple parser if available OR just display text nicely.
// Let's assume simple rendering for now to avoid package install issues unless requested.
// Wait, I seeded Markdown content. I should probably direct render it or use a simple substitution.
// Users context: "The user approved implementation plan".
// I will render as simple text with whitespace preservation for MVP to ensure it builds.

export default async function CategoryReaderPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const supabase = await createServerClient();

    const { data: category } = await supabase.from('wiki_categories').select('*').eq('slug', slug).single();
    if (!category) notFound();

    const { data: articles } = await supabase
        .from('wiki_articles')
        .select('*')
        .eq('category_id', category.id)
        .eq('published', true)
        .order('title', { ascending: true }); // Should order by separate index in future

    if (!articles) return <div>Vide</div>;

    return (
        <div className="container mx-auto px-4 py-6 md:py-8 max-w-4xl">
            <div className="mb-6 md:mb-8 border-b border-milo-kaki-200 pb-4 md:pb-6">
                <span className="text-xs md:text-sm text-milo-kaki-600 uppercase tracking-widest font-bold">Encyclopédie</span>
                <h1 className="text-title heading-shadow text-gray-900 mt-2">{category.title}</h1>
                <p className="text-lead text-gray-600 mt-2">{category.description}</p>
            </div>

            <div className="space-y-8 md:space-y-12">
                {articles.map((article) => (
                    <article key={article.id} className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                        <h2 className="text-h3 font-bold text-milo-kaki-800 mb-4 md:mb-6 border-l-4 border-milo-kaki-500 pl-4">
                            {article.title}
                        </h2>

                        <div className="prose prose-stone max-w-none text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                            {/* Simplistic Markdown Rendering for MVP without external libs */}
                            {(article.content || '').split('\n').map((line, i) => {
                                if (line.startsWith('# ')) return <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-black">{line.replace('# ', '')}</h3>;
                                if (line.startsWith('## ')) return <h4 key={i} className="text-lg font-bold mt-4 mb-2 text-gray-800">{line.replace('## ', '')}</h4>;
                                if (line.startsWith('* ')) return <li key={i} className="ml-4 list-disc">{line.replace('* ', '')}</li>;
                                return <p key={i} className="mb-2">{line}</p>;
                            })}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
