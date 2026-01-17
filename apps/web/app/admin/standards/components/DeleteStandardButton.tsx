'use client';

import { deleteStandard } from '../actions';

type DeleteStandardButtonProps = {
    id: string;
};

export default function DeleteStandardButton({ id }: DeleteStandardButtonProps) {
    const handleDelete = async () => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce standard ?')) {
            await deleteStandard(id);
        }
    };

    return (
        <button
            type="button"
            onClick={handleDelete}
            className="text-red-600 hover:underline text-sm font-medium ml-4"
        >
            Supprimer
        </button>
    );
}
