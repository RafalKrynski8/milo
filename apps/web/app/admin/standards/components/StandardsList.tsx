'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import StandardForm from './StandardForm';
import DeleteStandardButton from './DeleteStandardButton';

type Standard = Tables<'physical_standards'>;

type StandardsListProps = {
    standards: Standard[];
};

export default function StandardsList({ standards }: StandardsListProps) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingStandard, setEditingStandard] = useState<Standard | null>(null);
    const [filterGender, setFilterGender] = useState<string>('all');
    const [filterType, setFilterType] = useState<string>('all');

    const handleCreateSuccess = () => {
        setIsCreating(false);
    };

    const handleUpdateSuccess = () => {
        setEditingStandard(null);
    };

    const filteredStandards = standards.filter(std => {
        if (filterGender !== 'all' && std.gender !== filterGender && std.gender !== null) return false;
        if (filterType !== 'all' && std.test_type !== filterType) return false;
        return true;
    });

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-title heading-shadow text-milo-kaki-700">
                    Gestion des Standards
                </h1>
                <Button onClick={() => setIsCreating(true)} disabled={isCreating || !!editingStandard}>
                    + Ajouter un Standard
                </Button>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
                <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
                >
                    <option value="all">Tous les Tests</option>
                    <option value="run_2400">Course 2400m</option>
                    <option value="run_5000">Course 5km</option>
                    <option value="pull_ups">Tractions</option>
                    <option value="push_ups">Pompages</option>
                    <option value="sit_ups">Abdominaux</option>
                    <option value="swim_100">Natation 100m</option>
                    <option value="walk_8000">Marche 8km</option>
                </select>

                <select
                    value={filterGender}
                    onChange={(e) => setFilterGender(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
                >
                    <option value="all">Tous les Genres</option>
                    <option value="M">Hommes</option>
                    <option value="F">Femmes</option>
                </select>
            </div>

            {/* Form Area */}
            {(isCreating || editingStandard) && (
                <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <StandardForm
                        standardToEdit={editingStandard}
                        onCancel={() => {
                            setIsCreating(false);
                            setEditingStandard(null);
                        }}
                        onSuccess={editingStandard ? handleUpdateSuccess : handleCreateSuccess}
                    />
                </div>
            )}

            {/* Standards Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-milo-kaki-500 text-white">
                            <tr>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase">Type</th>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase">Genre</th>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase">Age</th>
                                <th className="px-6 py-4 text-left font-bold text-sm uppercase">Performance</th>
                                <th className="px-6 py-4 text-center font-bold text-sm uppercase">Score</th>
                                <th className="px-6 py-4 text-right font-bold text-sm uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredStandards && filteredStandards.length > 0 ? (
                                filteredStandards.map((std) => (
                                    <tr key={std.id} className="hover:bg-gray-50 transition duration-150">
                                        <td className="px-6 py-4 font-semibold text-gray-800 capitalize">
                                            {std.test_type.replace('_', ' ')}
                                        </td>
                                        <td className="px-6 py-4">
                                            {std.gender === 'M' && <span className="text-blue-600 font-bold">M</span>}
                                            {std.gender === 'F' && <span className="text-pink-600 font-bold">F</span>}
                                            {std.gender === 'X' && <span className="text-purple-600 font-bold">X</span>}
                                            {std.gender === null && <span className="text-gray-500 italic">Tous</span>}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {std.age_min ? std.age_min : '0'} - {std.age_max ? std.age_max : '∞'}
                                        </td>
                                        <td className="px-6 py-4 font-mono font-medium text-gray-800">
                                            {std.performance_value}
                                        </td>
                                        <td className="px-6 py-4 text-center font-bold text-milo-kaki-700">
                                            {std.score}/20
                                        </td>
                                        <td className="px-6 py-4 text-right whitespace-nowrap">
                                            <button
                                                onClick={() => {
                                                    setEditingStandard(std);
                                                    setIsCreating(false);
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className="text-blue-600 hover:text-blue-800 hover:underline mr-4 font-medium text-sm"
                                            >
                                                Modifier
                                            </button>
                                            <DeleteStandardButton id={std.id} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                        Aucun standard trouvé pour ces filtres.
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
