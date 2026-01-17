'use client';

import { useActionState, useEffect, useState } from "react";
import { createArticle, updateArticle, deleteArticle, type ActionState } from "../actions";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Article = {
    id: string;
    title: string;
    slug: string;
    content: string;
    published: boolean | null;
    updated_at: string;
};

type ArticleEditorProps = {
    categoryId: string;
    article: Article | null;
    categoryTitle?: string;
};

const initialState: ActionState = {};

export default function ArticleEditor({ categoryId, article, categoryTitle }: ArticleEditorProps) {
    const router = useRouter();
    const action = article
        ? updateArticle.bind(null, article.id, categoryId)
        : createArticle.bind(null, categoryId);

    const [state, formAction, isPending] = useActionState(action, initialState);

    // Simple auto-save simulation or logic could go here, but keeping it simple for MVP.
    // We could add a "Preview" tab later.

    useEffect(() => {
        if (state.success) {
            // Optional: redirect back to list or show toast
            // For now, let's just refresh or redirect if it was a new article (handled by server revalidate but client might strictly need navigation)
            if (!article) {
                 router.push(`/admin/encyclopedie/${categoryId}`);
            }
        }
    }, [state.success, categoryId, router, article]);

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 animate-in fade-in">
             <div className="flex justify-between items-center mb-6">
                 <div>
                    <h2 className="text-title heading-shadow text-gray-800">
                        {article ? 'Modifier l\'Article' : 'Nouvel Article'}
                    </h2>
                    <p className="text-lead text-gray-600 mt-1">
                        Dans la catégorie : <span className="font-medium text-milo-kaki-700">{categoryTitle}</span>
                    </p>
                 </div>
                 <div className="flex gap-3">
                     <Link 
                        href={`/admin/encyclopedie/${categoryId}`}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition border border-transparent hover:border-gray-200"
                    >
                        Annuler
                    </Link>
                    {article && (
                        <button
                            type="button"
                            onClick={async () => {
                                if(confirm('Supprimer cet article ?')) {
                                    await deleteArticle(article.id, categoryId);
                                    router.push(`/admin/encyclopedie/${categoryId}`);
                                }
                            }}
                            className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                            Supprimer
                        </button>
                    )}
                 </div>
            </div>

            <form action={formAction} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                            <input
                                type="text"
                                name="title"
                                defaultValue={article?.title}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none text-lg font-medium"
                                required
                                placeholder="Titre de la leçon..."
                            />
                        </div>

                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contenu (Markdown)</label>
                            <div className="relative">
                                <textarea
                                    name="content"
                                    defaultValue={article?.content}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-milo-kaki-500 outline-none font-mono text-sm"
                                    rows={20}
                                    required
                                    placeholder="# Introduction\n\nVotre contenu ici..."
                                />
                                <div className="absolute top-2 right-2 opacity-50 text-xs text-gray-400 select-none pointer-events-none">
                                    Markdown supporté
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Sidebar Options */}
                         <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                             <h3 className="font-medium text-gray-900 mb-3">Publication</h3>
                             
                             <label className="flex items-center gap-2 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    name="published" 
                                    defaultChecked={article?.published || false}
                                    className="w-5 h-5 text-milo-kaki-600 rounded focus:ring-milo-kaki-500 border-gray-300"
                                />
                                <span className="text-gray-700">Publié</span>
                             </label>
                             <p className="text-xs text-gray-500 mt-2">
                                 Si décoché, l'article sera visible uniquement par les admins (Brouillon).
                             </p>
                         </div>

                         <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                             <h3 className="font-medium text-gray-900 mb-2">Infos</h3>
                             {article && (
                                 <div className="text-xs text-gray-500 space-y-1">
                                     <p>ID: <span className="font-mono">{article.id.split('-')[0]}...</span></p>
                                     <p>Dernière modif: {new Date(article.updated_at).toLocaleDateString()}</p>
                                 </div>
                             )}
                             {!article && <p className="text-xs text-gray-500">Nouvel article non sauvegardé.</p>}
                         </div>

                         <button
                            type="submit"
                            disabled={isPending}
                            className="w-full px-4 py-3 bg-milo-kaki-600 text-white font-medium rounded-lg hover:bg-milo-kaki-700 transition shadow-sm disabled:opacity-50"
                        >
                            {isPending ? 'Enregistrement...' : 'Sauvegarder'}
                        </button>

                         {state.error && (
                            <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                                {state.error}
                            </div>
                        )}
                        {state.success && (
                            <div className="p-3 bg-green-50 text-green-700 rounded-lg text-sm">
                                {state.success}
                            </div>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
}
