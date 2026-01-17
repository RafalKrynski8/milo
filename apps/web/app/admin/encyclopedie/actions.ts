'use server';

import { createServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export type ActionState = {
    success?: string;
    error?: string;
};

export async function createCategory(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const icon_name = formData.get('icon_name') as string;
    // Auto-generate slug from title if not provided
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    if (!title) {
        return { error: 'Le titre est obligatoire.' };
    }

    const { error } = await supabase
        .from('wiki_categories')
        .insert({
            title,
            slug,
            description,
            icon_name,
        });

    if (error) {
        if (error.code === '23505') { // Unique violation
            return { error: 'Une catégorie avec ce titre existe déjà.' };
        }
        return { error: error.message };
    }

    revalidatePath('/admin/encyclopedie');
    return { success: 'Catégorie créée avec succès.' };
}

export async function updateCategory(id: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const icon_name = formData.get('icon_name') as string;

    if (!title) {
        return { error: 'Le titre est obligatoire.' };
    }

    const { error } = await supabase
        .from('wiki_categories')
        .update({
            title,
            description,
            icon_name,
        })
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/encyclopedie');
    return { success: 'Catégorie mise à jour avec succès.' };
}

export async function deleteCategory(id: string): Promise<ActionState> {
    const supabase = await createServerClient();

    const { error } = await supabase
        .from('wiki_categories')
        .delete()
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/encyclopedie');
    return { success: 'Catégorie supprimée.' };
}

// --- ARTICLES ---

export async function createArticle(categoryId: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const published = formData.get('published') === 'on';

    // Auto-generate slug
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now().toString().slice(-4);

    if (!title || !content) {
        return { error: 'Titre et contenu obligatoires.' };
    }

    const { error } = await supabase
        .from('wiki_articles')
        .insert({
            title,
            slug,
            content,
            published,
            category_id: categoryId,
            author_id: user?.id,
        });

    if (error) {
        return { error: error.message };
    }

    revalidatePath(`/admin/encyclopedie/${categoryId}`);
    return { success: 'Article créé.' };
}

export async function updateArticle(id: string, categoryId: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const published = formData.get('published') === 'on';

    if (!title || !content) {
        return { error: 'Titre et contenu obligatoires.' };
    }

    const { error } = await supabase
        .from('wiki_articles')
        .update({
            title,
            content,
            published,
            updated_at: new Date().toISOString(),
        })
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    // Revalidate multiple paths to be safe
    revalidatePath(`/admin/encyclopedie/${categoryId}`);
    revalidatePath(`/admin/encyclopedie/articles/${id}`);

    return { success: 'Article mis à jour.' };
}

export async function deleteArticle(id: string, categoryId: string): Promise<ActionState> {
    const supabase = await createServerClient();

    const { error } = await supabase
        .from('wiki_articles')
        .delete()
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath(`/admin/encyclopedie/${categoryId}`);
    return { success: 'Article supprimé.' };
}
