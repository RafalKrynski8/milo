'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import RankForm from './RankForm';
import DeleteRankButton from './DeleteRankButton';

type Rank = Tables<'ranks'>;

type GradesListProps = {
    grades: Rank[];
};

export default function GradesList({ grades }: GradesListProps) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingRank, setEditingRank] = useState<Rank | null>(null);

    const handleCreateSuccess = () => {
        setIsCreating(false);
    };

    const handleUpdateSuccess = () => {
        setEditingRank(null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-title heading-shadow text-milo-kaki-700">
                    Gestion des Grades
                </h1>
                <Button onClick={() => setIsCreating(true)} disabled={isCreating || !!editingRank}>
                    + Ajouter un Grade
                </Button>
            </div>

            {/* Form Area - Collapsible */}
            {(isCreating || editingRank) && (
                <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <RankForm
                        rankToEdit={editingRank}
                        onCancel={() => {
                            setIsCreating(false);
                            setEditingRank(null);
                        }}
                        onSuccess={editingRank ? handleUpdateSuccess : handleCreateSuccess}
                    />
                </div>
            )}

            {/* Grades Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-milo-kaki-500 text-white">
                            <tr>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase tracking-wider">Nom</th>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase tracking-wider">Abréviation</th>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase tracking-wider">Catégorie</th>
                                <th className="px-6 py-4 text-center font-bold text-sm uppercase tracking-wider">Ordre</th>
                                <th className="px-6 py-4 text-right font-bold text-sm uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {grades && grades.length > 0 ? (
                                grades.map((grade) => (
                                    <tr
                                        key={grade.id}
                                        className="hover:bg-gray-50 transition duration-150"
                                    >
                                        <td className="px-6 py-4 font-semibold text-gray-800">{grade.name}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 bg-milo-sand-500 text-milo-kaki-700 rounded-full text-xs font-bold uppercase tracking-wide">
                                                {grade.abbreviation}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 capitalize">
                                            {grade.category === 'volunteer' && 'Volontaire'}
                                            {grade.category === 'nco' && 'Sous-Officier'}
                                            {grade.category === 'officer' && 'Officier'}
                                        </td>
                                        <td className="px-6 py-4 text-center text-gray-500 text-sm font-mono">
                                            {grade.order_index}
                                        </td>
                                        <td className="px-6 py-4 text-right whitespace-nowrap">
                                            <button
                                                onClick={() => {
                                                    setEditingRank(grade);
                                                    setIsCreating(false);
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className="text-blue-600 hover:text-blue-800 hover:underline mr-4 font-medium text-sm"
                                            >
                                                Modifier
                                            </button>
                                            <DeleteRankButton id={grade.id} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <p className="text-lg font-medium text-gray-900">Aucun grade trouvé</p>
                                            <p className="text-sm text-gray-500 mt-1">Commencez par en ajouter un nouveau.</p>
                                            <button
                                                onClick={() => setIsCreating(true)}
                                                className="mt-4 text-milo-kaki-500 hover:text-milo-kaki-700 font-medium"
                                            >
                                                Créer le premier grade
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
