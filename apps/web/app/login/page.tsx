'use client';

import { useActionState } from 'react';
import { login } from './actions';
import { Button } from '@/components/ui/Button';

// Initial state for the form
const initialState = {
    error: '',
};

export default function LoginPage() {
    // Use React 19's useActionState for form handling
    const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
        const result = await login(formData);
        if (result?.error) {
            return { error: result.error };
        }
        return { error: '' };
    }, initialState);

    return (
        <div className="min-h-dvh flex items-center justify-center bg-stone-50">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-milo-kaki-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                        M
                    </div>
                    <h1 className="text-title heading-shadow text-gray-900">Connexion MILO</h1>
                    <p className="text-gray-500 mt-2">Accès réservé au personnel autorisé</p>
                </div>

                <form action={formAction} className="space-y-6">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 focus:border-milo-kaki-500 outline-none transition"
                            placeholder="admin@milo.be"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Mot de passe
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 focus:border-milo-kaki-500 outline-none transition"
                            placeholder="••••••••"
                        />
                    </div>

                    {state?.error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-200">
                            {state.error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full justify-center"
                        disabled={isPending}
                    >
                        {isPending ? 'Connexion...' : 'Se connecter'}
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    <p>Problème de connexion ? Contactez le S6.</p>
                </div>
            </div>
        </div>
    );
}
