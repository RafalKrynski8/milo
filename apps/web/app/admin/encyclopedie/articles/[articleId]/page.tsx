import { createServerClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ArticleEditor from "../../components/ArticleEditor";

// This page handles both Creating (if articleId is 'new') and Editing
export default async function ArticlePage({ params }: { params: { articleId: string } }) {
    const { articleId } = await params;
    const supabase = await createServerClient();

    let article = null;
    let category = null;

    if (articleId === 'new') {
        // We need the category ID from the previous page context usually, 
        // but Next.js routing /admin/encyclopedie/[categoryId]/new is messy if we use this structure.
        // Let's assume the user navigated from /admin/encyclopedie/[categoryId]/new
        // Wait, my routing in CategoryArticlesPage was `/admin/encyclopedie/${category.id}/new`.
        // So this page component likely won't catch that route if it's strictly `articles/[articleId]`.
        // I need to align the routes.

        // Option A: /admin/encyclopedie/[categoryId]/new -> New Article
        // Option B: /admin/encyclopedie/articles/[articleId] -> Edit Article

        // Let's handle the "Edit" case here first.
        notFound(); // Should not happen for 'new' here if I use separate route.
    }

    // Fetch Article to Edit
    const { data: fetchedArticle, error } = await supabase
        .from('wiki_articles')
        .select('*, wiki_categories(*)')
        .eq('id', articleId)
        .single();

    if (error || !fetchedArticle) {
        notFound();
    }

    article = fetchedArticle;
    // @ts-ignore
    category = article.wiki_categories;

    return (
        <div className="max-w-4xl mx-auto">
            <ArticleEditor
                categoryId={category?.id || ''}
                article={article as any}
                categoryTitle={category?.title}
            />
        </div>
    );
}
