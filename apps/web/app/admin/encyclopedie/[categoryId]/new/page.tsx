import { createServerClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ArticleEditor from "../../components/ArticleEditor";

export default async function NewArticlePage({ params }: { params: { categoryId: string } }) {
    const { categoryId } = await params;
    const supabase = await createServerClient();

    // Verify Category exists
    const { data: category, error } = await supabase
        .from('wiki_categories')
        .select('*')
        .eq('id', categoryId)
        .single();

    if (error || !category) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto">
            <ArticleEditor
                categoryId={categoryId}
                article={null}
                categoryTitle={category.title}
            />
        </div>
    );
}
