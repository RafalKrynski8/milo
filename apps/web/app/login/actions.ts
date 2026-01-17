'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';

export async function login(formData: FormData) {
    const supabase = await createServerClient();

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return { error: error.message };
    }

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        revalidatePath('/', 'layout');

        if (profile?.role === 'admin') {
            redirect('/admin');
        } else {
            redirect('/dashboard');
        }
    } else {
        return { error: 'Erreur lors de la récupération de l\'utilisateur.' };
    }
}

export async function signOut() {
    const supabase = await createServerClient();
    await supabase.auth.signOut();

    revalidatePath('/', 'layout');
    redirect('/login');
}
