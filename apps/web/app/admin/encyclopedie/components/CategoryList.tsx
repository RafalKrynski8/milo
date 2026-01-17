'use client';

import { useState } from "react";
import CategoryForm from "./CategoryForm";
// Note: We'll implement DeleteCategoryButton inline or separately if simple enough,
// or just standard button with confirm for MVP.
import { deleteCategory } from "../actions";

type Category = {
    id: string;
    title: string;
    description: string | null;
    icon_name: string | null;
    slug: string;
    created_at: string;
    updated_at: string;
    order_index: number | null;
};

export default function CategoryList({ categories }: { categories: Category[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    return (
        <div>
            {/* Action Bar */}
            <div className="mb-6">
                <button
                    onClick={() => setIsCreating(true)}
                    disabled={isCreating || !!editingCategory}
                    className="px-4 py-2 bg-milo-kaki-500 text-white rounded-lg hover:bg-milo-kaki-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    + Nouvelle Catégorie
                </button>
            </div>

            {/* Forms */}
            {(isCreating || editingCategory) && (
                <CategoryForm
                    categoryToEdit={editingCategory}
                    onCancel={() => {
                        setIsCreating(false);
                        setEditingCategory(null);
                    }}
                    onSuccess={() => {
                        setIsCreating(false);
                        setEditingCategory(null);
                    }}
                />
            )}

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => (
                    <div key={cat.id} className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 bg-milo-kaki-50 rounded-lg flex items-center justify-center text-milo-kaki-700">
                                {/* Placeholder for Icon - dynamic icons later */}
                                <span className="font-bold text-lg">{cat.title.substring(0, 2).toUpperCase()}</span>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setEditingCategory(cat)}
                                    className="text-sm text-gray-500 hover:text-milo-kaki-600"
                                >
                                    Éditer
                                </button>
                                <form action={async () => {
                                    if (confirm('Supprimer cette catégorie ?')) {
                                        await deleteCategory(cat.id);
                                    }
                                }}>
                                    <button type="submit" className="text-sm text-red-400 hover:text-red-600">
                                        Supprimer
                                    </button>
                                </form>
                            </div>
                        </div>

                        <h3 className="text-h3 font-bold text-gray-800 mb-2">{cat.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">
                            {cat.description || "Aucune description."}
                        </p>

                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                            <a href={`/admin/encyclopedie/${cat.id}`} className="text-sm font-medium text-milo-kaki-600 hover:text-milo-kaki-800">
                                📂 Gérer les articles
                            </a>
                            <div className="text-xs text-gray-400">
                                {new Date(cat.created_at).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {categories.length === 0 && !isCreating && (
                <div className="text-center py-12 bg-stone-50 rounded-xl border border-dashed border-stone-300">
                    <p className="text-gray-500">Aucune catégorie pour le moment.</p>
                </div>
            )}
        </div>
    );
}
