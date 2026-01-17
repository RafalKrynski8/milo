'use client';

import { useActionState } from 'react';
import { deleteRank } from '../actions';

type DeleteRankButtonProps = {
    id: string;
};

export default function DeleteRankButton({ id }: DeleteRankButtonProps) {
    const handleDelete = async () => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce grade ?')) {
            await deleteRank(id);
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
