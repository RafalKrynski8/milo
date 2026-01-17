'use client';

import { useActionState, useEffect, useState } from 'react';
import { createRank, updateRank, ActionState } from '../actions';
import { Button } from '@/components/ui/Button';

type Rank = {
    id: string;
    name: string;
    abbreviation: string;
    category: 'volunteer' | 'nco' | 'officer' | null;
    order_index: number | null;
    image_url: string | null;
};

type RankFormProps = {
    rankToEdit?: Rank | null;
    onCancel?: () => void;
    onSuccess?: () => void;
};

const initialState: ActionState = {};

export default function RankForm({ rankToEdit, onCancel, onSuccess }: RankFormProps) {
    // Bind the update action with the ID if we are editing
    const action = rankToEdit
        ? updateRank.bind(null, rankToEdit.id)
        : createRank;

    const [state, formAction, isPending] = useActionState(action, initialState);

    // Effect to handle success (reset form or close modal)
    useEffect(() => {
        if (state.success) {
            if (onSuccess) onSuccess();
            // Optionally reset form if it was a create, but mostly we'll close the modal or it will re-render
        }
    }, [state.success, onSuccess]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                {rankToEdit ? 'Modifier le Grade' : 'Ajouter un nouveau Grade'}
            </h2>

            <form action={formAction} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Nom du Grade
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            defaultValue={rankToEdit?.name || ''}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                            placeholder="Ex: Sergent"
                        />
                    </div>

                    <div>
                        <label htmlFor="abbreviation" className="block text-sm font-medium text-gray-700 mb-1">
                            Abréviation
                        </label>
                        <input
                            type="text"
                            id="abbreviation"
                            name="abbreviation"
                            defaultValue={rankToEdit?.abbreviation || ''}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                            placeholder="Ex: Sgt"
                        />
                    </div>

                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Catégorie
                        </label>
                        <select
                            id="category"
                            name="category"
                            defaultValue={rankToEdit?.category || 'volunteer'}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none bg-white"
                        >
                            <option value="volunteer">Volontaire</option>
                            <option value="nco">Sous-Officier</option>
                            <option value="officer">Officier</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="order_index" className="block text-sm font-medium text-gray-700 mb-1">
                            Ordre (Tri)
                        </label>
                        <input
                            type="number"
                            id="order_index"
                            name="order_index"
                            defaultValue={rankToEdit?.order_index || 0}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        />
                    </div>
                </div>

                {state.error && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                        {state.error}
                    </div>
                )}

                {state.success && (
                    <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm">
                        {state.success}
                    </div>
                )}

                <div className="flex justify-end gap-3 mt-6">
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                        >
                            Annuler
                        </button>
                    )}
                    <Button type="submit" disabled={isPending}>
                        {isPending ? 'Enregistrement...' : (rankToEdit ? 'Mettre à jour' : 'Ajouter')}
                    </Button>
                </div>
            </form>
        </div>
    );
}
