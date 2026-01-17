'use client';

import { useActionState, useEffect } from "react";
import { createCategory, updateCategory, type ActionState } from "../actions";

type Category = {
    id: string;
    title: string;
    description: string | null;
    icon_name: string | null;
    slug: string;
};

type CategoryFormProps = {
    categoryToEdit?: Category | null;
    onCancel: () => void;
    onSuccess: () => void;
};

const initialState: ActionState = {};

export default function CategoryForm({ categoryToEdit, onCancel, onSuccess }: CategoryFormProps) {
    const action = categoryToEdit
        ? updateCategory.bind(null, categoryToEdit.id)
        : createCategory;

    const [state, formAction, isPending] = useActionState(action, initialState);

    useEffect(() => {
        if (state.success) {
            onSuccess();
        }
    }, [state.success, onSuccess]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8 animate-in fade-in slide-in-from-top-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                {categoryToEdit ? 'Modifier la Catégorie' : 'Nouvelle Catégorie'}
            </h2>

            <form action={formAction} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                    <input
                        type="text"
                        name="title"
                        defaultValue={categoryToEdit?.title}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        required
                        placeholder="Ex: Tactique, Santé..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        defaultValue={categoryToEdit?.description || ''}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        rows={2}
                        placeholder="Courte description du sujet..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom Icône (Lucide)</label>
                    <input
                        type="text"
                        name="icon_name"
                        defaultValue={categoryToEdit?.icon_name || ''}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        placeholder="Ex: book, shield, zap..."
                    />
                </div>

                {state.error && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                        {state.error}
                    </div>
                )}

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-4 py-2 bg-milo-kaki-500 text-white rounded-lg hover:bg-milo-kaki-600 transition disabled:opacity-50"
                    >
                        {isPending ? 'Enregistrement...' : (categoryToEdit ? 'Mettre à jour' : 'Créer')}
                    </button>
                </div>
            </form>
        </div>
    );
}
