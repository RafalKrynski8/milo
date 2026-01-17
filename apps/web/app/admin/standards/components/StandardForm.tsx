'use client';

import { useActionState, useEffect } from 'react';
import { createStandard, updateStandard, ActionState } from '../actions';
import { Button } from '@/components/ui/Button';

type Standard = Tables<'physical_standards'>;

type StandardFormProps = {
    standardToEdit?: Standard | null;
    onCancel?: () => void;
    onSuccess?: () => void;
};

const initialState: ActionState = {};

export default function StandardForm({ standardToEdit, onCancel, onSuccess }: StandardFormProps) {
    const action = standardToEdit
        ? updateStandard.bind(null, standardToEdit.id)
        : createStandard;

    const [state, formAction, isPending] = useActionState(action, initialState);

    useEffect(() => {
        if (state.success) {
            if (onSuccess) onSuccess();
        }
    }, [state.success, onSuccess]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                {standardToEdit ? 'Modifier le Standard' : 'Ajouter un Standard'}
            </h2>

            <form action={formAction} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Test Type - Could be a Select if we restrict types */}
                    <div>
                        <label htmlFor="test_type" className="block text-sm font-medium text-gray-700 mb-1">
                            Type de Test
                        </label>
                        <select
                            id="test_type"
                            name="test_type"
                            defaultValue={standardToEdit?.test_type || 'run_2400'}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none bg-white"
                        >
                            <option value="run_2400">Course 2400m (Cooper)</option>
                            <option value="run_5000">Course 5km</option>
                            <option value="pull_ups">Tractions (Pull-ups)</option>
                            <option value="push_ups">Pompages (Push-ups)</option>
                            <option value="sit_ups">Abdominaux (Sit-ups)</option>
                            <option value="swim_100">Natation 100m</option>
                            <option value="walk_8000">Marche 8km (Bottines)</option>
                        </select>
                    </div>

                    {/* Gender */}
                    <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                            Genre
                        </label>
                        <select
                            id="gender"
                            name="gender"
                            defaultValue={standardToEdit?.gender || 'M'}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none bg-white"
                        >
                            <option value="M">Homme</option>
                            <option value="F">Femme</option>
                            <option value="X">Neutre / Mixte</option>
                            <option value="null">Tous</option>
                        </select>
                    </div>

                    {/* Age Min */}
                    <div>
                        <label htmlFor="age_min" className="block text-sm font-medium text-gray-700 mb-1">
                            Age Min (Optional)
                        </label>
                        <input
                            type="number"
                            id="age_min"
                            name="age_min"
                            defaultValue={standardToEdit?.age_min || ''}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        />
                    </div>

                    {/* Age Max */}
                    <div>
                        <label htmlFor="age_max" className="block text-sm font-medium text-gray-700 mb-1">
                            Age Max (Optional)
                        </label>
                        <input
                            type="number"
                            id="age_max"
                            name="age_max"
                            defaultValue={standardToEdit?.age_max || ''}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        />
                    </div>

                    {/* Performance Value */}
                    <div>
                        <label htmlFor="performance_value" className="block text-sm font-medium text-gray-700 mb-1">
                            Performance (ex: 720 sec, 15 reps)
                        </label>
                        <input
                            type="number"
                            id="performance_value"
                            name="performance_value"
                            step="0.01"
                            required
                            defaultValue={standardToEdit?.performance_value || ''}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">Secondes pour temps, Répétitions pour force.</p>
                    </div>

                    {/* Score */}
                    <div>
                        <label htmlFor="score" className="block text-sm font-medium text-gray-700 mb-1">
                            Score / Note (ex: 20 &rarr; 20/20)
                        </label>
                        <input
                            type="number"
                            id="score"
                            name="score"
                            required
                            defaultValue={standardToEdit?.score || ''}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none"
                        />
                    </div>
                </div>

                {state.error && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                        {state.error}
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
                        {isPending ? 'Enregistrement...' : (standardToEdit ? 'Mettre à jour' : 'Ajouter')}
                    </Button>
                </div>
            </form>
        </div>
    );
}
