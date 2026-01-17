'use server';

import { createServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export type ActionState = {
    error?: string;
    success?: string;
};

export async function createStandard(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const test_type = formData.get('test_type') as string;
    const genderRaw = formData.get('gender') as string;
    // Convert explicit string 'null' from select to actual null, otherwise use the value (M/F/X)
    const gender = genderRaw === 'null' ? null : (genderRaw as 'M' | 'F' | 'X');

    const age_min = formData.get('age_min') ? parseInt(formData.get('age_min') as string) : null;
    const age_max = formData.get('age_max') ? parseInt(formData.get('age_max') as string) : null;
    const performance_value = parseFloat(formData.get('performance_value') as string);
    const score = parseInt(formData.get('score') as string);

    if (!test_type || isNaN(performance_value) || isNaN(score)) {
        return { error: 'Les champs Type, Performance et Score sont obligatoires.' };
    }

    const { error } = await supabase
        .from('physical_standards')
        .insert({
            test_type,
            gender,
            age_min,
            age_max,
            performance_value,
            score,
        } as any);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/standards');
    return { success: 'Standard ajouté avec succès.' };
}

export async function updateStandard(id: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createServerClient();

    const test_type = formData.get('test_type') as string;
    const genderRaw = formData.get('gender') as string;
    const gender = genderRaw === 'null' ? null : (genderRaw as 'M' | 'F' | 'X');

    const age_min = formData.get('age_min') ? parseInt(formData.get('age_min') as string) : null;
    const age_max = formData.get('age_max') ? parseInt(formData.get('age_max') as string) : null;
    const performance_value = formData.get('performance_value') as string;
    const score = parseInt(formData.get('score') as string);

    if (!test_type || !performance_value || isNaN(score)) {
        return { error: 'Les champs Type, Performance et Score sont obligatoires.' };
    }

    const { error } = await supabase
        .from('physical_standards')
        .update({
            test_type,
            gender,
            age_min,
            age_max,
            performance_value,
            score,
        })
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/standards');
    return { success: 'Standard mis à jour avec succès.' };
}

export async function deleteStandard(id: string): Promise<ActionState | void> {
    const supabase = await createServerClient();

    const { error } = await supabase
        .from('physical_standards')
        .delete()
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath('/admin/standards');
}
