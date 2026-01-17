'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { addXP } from '../../actions';

type GameState = 'intro' | 'playing' | 'result';

interface CognitiveShellProps {
    title: string;
    description: string;
    icon: string; // Keeping string for now to avoid breaking all consumers
    questionsCount: number;
    xpPerQuestion: number;
    children: (props: {
        onComplete: (score: number) => void;
        onProgress: (current: number) => void;
    }) => React.ReactNode;
}

export default function CognitiveShell({
    title,
    description,
    icon,
    questionsCount,
    xpPerQuestion,
    children
}: CognitiveShellProps) {
    const router = useRouter();
    const [gameState, setGameState] = useState<GameState>('intro');
    const [score, setScore] = useState(0);
    const [progress, setProgress] = useState(0);

    const handleGameComplete = async (finalScore: number) => {
        setScore(finalScore);
        setGameState('result');
        const xpEarned = finalScore * xpPerQuestion;

        if (xpEarned > 0) {
            await addXP(xpEarned, `cognitive_${title.toLowerCase().replace(/\s/g, '_')}`, { score: finalScore });
            router.refresh();
        }
    };

    if (gameState === 'intro') {
        return (
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg border border-stone-100 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-stone-50 h-32 flex items-center justify-center relative border-b border-stone-100">
                    <span className="text-6xl relative z-10 grayscale opacity-80">{icon}</span>
                </div>
                <div className="p-8 text-center">
                    <h1 className="text-title heading-shadow text-gray-900 mb-3">{title}</h1>
                    <p className="text-lead text-gray-600 mb-8 leading-relaxed">
                        {description}
                    </p>
                    <div className="bg-stone-50 p-4 rounded-lg mb-8 flex justify-center gap-8 border border-stone-100">
                        <div className="text-center">
                            <span className="block text-xl font-bold text-milo-blue-600">{questionsCount}</span>
                            <span className="text-xs text-stone-500 uppercase font-bold tracking-wider">Questions</span>
                        </div>
                        <div className="text-center border-l border-stone-200 pl-8">
                            <span className="block text-xl font-bold text-orange-500">~{questionsCount * xpPerQuestion}</span>
                            <span className="text-xs text-stone-500 uppercase font-bold tracking-wider">XP Max</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setGameState('playing')}
                        className="w-full py-3 bg-milo-blue-600 text-white rounded-md font-semibold text-lg hover:bg-milo-blue-700 active:scale-[0.98] transition-all shadow-sm"
                    >
                        Commencer le Test
                    </button>
                    <Link href="/academy/cognitive" className="block mt-6 text-stone-400 text-xs font-bold uppercase tracking-widest hover:text-stone-600 transition">
                        Annuler
                    </Link>
                </div>
            </div>
        );
    }

    if (gameState === 'result') {
        const xpEarned = score * xpPerQuestion;
        const percentage = Math.round((score / questionsCount) * 100);

        return (
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg border border-stone-100 overflow-hidden p-8 text-center animate-in slide-in-from-bottom-4 duration-500">
                <div className="mb-6 relative inline-block">
                    <span className="text-6xl">{percentage >= 80 ? '🎖️' : percentage >= 50 ? '👍' : '🚧'}</span>
                    <div className="absolute -bottom-2 -right-2 bg-stone-900 text-white text-xs font-bold px-2 py-1 rounded-full">
                        {percentage}%
                    </div>
                </div>

                <h2 className="text-title heading-shadow text-gray-900 mb-2">Test Terminé</h2>
                <p className="text-lead text-gray-600 mb-8">Votre performance a été enregistrée.</p>

                <div className="bg-stone-50 border border-stone-200 p-6 rounded-lg mb-8 flex justify-between items-center">
                    <div className="text-left">
                        <span className="block text-xs text-stone-500 uppercase font-bold mb-1">Score</span>
                        <span className="text-xl font-bold text-gray-900">{score} / {questionsCount}</span>
                    </div>
                    <div className="text-right">
                        <span className="block text-xs text-orange-600 uppercase font-bold mb-1">XP Gagné</span>
                        <span className="text-2xl font-bold text-orange-600">+{xpEarned}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={() => {
                            setGameState('intro');
                            setScore(0);
                            setProgress(0);
                        }}
                        className="w-full py-3 bg-white border border-stone-200 text-stone-700 rounded-md font-semibold hover:bg-stone-50 transition"
                    >
                        Réessayer
                    </button>
                    <Link
                        href="/academy/cognitive"
                        className="block w-full py-3 bg-stone-900 text-white rounded-md font-semibold hover:bg-black transition"
                    >
                        Retour au Hub
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4">
            {/* Header In-Game */}
            <div className="flex justify-between items-center mb-8 bg-white/80 backdrop-blur-md p-4 rounded-xl border border-stone-200 shadow-sm sticky top-4 z-50">
                <Link href="/academy/cognitive" className="w-8 h-8 flex items-center justify-center bg-stone-100 rounded-md text-stone-500 hover:bg-stone-200 transition">
                    ✕
                </Link>
                <div className="flex-1 mx-6">
                    <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-milo-blue-600 transition-all duration-500 ease-out"
                            style={{ width: `${((progress) / questionsCount) * 100}%` }}
                        />
                    </div>
                </div>
                <div className="font-bold text-stone-600 font-mono text-sm">
                    {progress + 1}/{questionsCount}
                </div>
            </div>

            {children({
                onComplete: handleGameComplete,
                onProgress: setProgress
            })}
        </div>
    );
}
