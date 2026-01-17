'use server';

import { createServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export type ActionState = {
    error?: string;
    success?: string;
};

export async function createRank(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const name = formData.get('name') as string;
    const abbreviation = formData.get('abbreviation') as string;
    const category = formData.get('category') as 'volunteer' | 'nco' | 'officer';
    const order_index = formData.get('order_index') ? parseInt(formData.get('order_index') as string) : null;

    if (!name || !abbreviation || !category) {
        return { error: 'Tous les champs obligatoires doivent être remplis.' };
    }

    const { error } = await supabase
        .from('ranks')
        .insert({
            name,
            abbreviation,
            category,
            order_index,
        });

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/grades');
    return { success: 'Grade ajouté avec succès.' };
}

export async function deleteRank(id: string): Promise<ActionState> {
    const supabase = await createServerClient();

    const { error } = await supabase
        .from('ranks')
        .delete()
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/grades');
    return { success: 'Grade supprimé avec succès.' };
}

export async function updateRank(id: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const name = formData.get('name') as string;
    const abbreviation = formData.get('abbreviation') as string;
    const category = formData.get('category') as 'volunteer' | 'nco' | 'officer';
    const order_index = formData.get('order_index') ? parseInt(formData.get('order_index') as string) : null;

    if (!name || !abbreviation || !category) {
        return { error: 'Tous les champs obligatoires doivent être remplis.' };
    }

    const { error } = await supabase
        .from('ranks')
        .update({
            name,
            abbreviation,
            category,
            order_index
        })
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/grades');
    return { success: 'Grade mis à jour avec succès.' };
}
