'use client';

import { useState, useEffect } from 'react';
import { NATO_ALPHABET, type NatoItem } from '@/lib/data/nato-alphabet';

export default function DrillOtanPage() {
    const [mode, setMode] = useState<'menu' | 'revision' | 'drill'>('menu');

    return (
        <div className="max-w-md mx-auto min-h-dvh bg-stone-50 pb-20">
            {/* Header */}
            <div className="bg-milo-kaki-800 text-white p-6 rounded-b-3xl shadow-lg mb-6">
                <h1 className="text-title heading-shadow text-center">📡 Drill OTAN</h1>
                <p className="text-center text-milo-kaki-200 text-sm mt-1">Maîtrisez l'alphabet radio</p>
            </div>

            <div className="px-4">
                {mode === 'menu' && (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4">
                        <button
                            onClick={() => setMode('revision')}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 hover:border-milo-kaki-500 transition text-left group"
                        >
                            <span className="text-3xl mb-2 block">📖</span>
                            <h3 className="font-bold text-lg text-gray-800 group-hover:text-milo-kaki-700">Révision</h3>
                            <p className="text-sm text-gray-500">Apprenez la liste A-Z avec les mémos.</p>
                        </button>

                        <button
                            onClick={() => setMode('drill')}
                            className="bg-gradient-to-br from-milo-kaki-600 to-milo-kaki-800 p-6 rounded-2xl shadow-lg text-white text-left group hover:scale-[1.02] transition-transform"
                        >
                            <span className="text-3xl mb-2 block">⚡</span>
                            <h3 className="font-bold text-lg">Drill Rapide</h3>
                            <p className="text-sm text-milo-kaki-100">Testez vos réflexes avec un quiz.</p>
                        </button>
                    </div>
                )}

                {mode === 'revision' && (
                    <div className="space-y-4 animate-in fade-in">
                        <button
                            onClick={() => setMode('menu')}
                            className="flex items-center text-sm text-gray-500 hover:text-black mb-4"
                        >
                            ← Retour Menu
                        </button>

                        <div className="grid gap-3">
                            {NATO_ALPHABET.map((item) => (
                                <div key={item.letter} className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-milo-kaki-50 rounded-lg flex items-center justify-center text-xl font-black text-milo-kaki-700">
                                            {item.letter}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{item.code}</p>
                                            <p className="text-xs text-gray-500 font-mono tracking-wide">{item.pronunciation}</p>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-400 italic text-right max-w-[120px]">
                                        {item.memo}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {mode === 'drill' && <DrillGame onExit={() => setMode('menu')} />}
            </div>
        </div>
    );
}

function DrillGame({ onExit }: { onExit: () => void }) {
    const [gameState, setGameState] = useState<'playing' | 'finished'>('playing');
    const [currentQuestion, setCurrentQuestion] = useState<NatoItem | null>(null);
    const [options, setOptions] = useState<string[]>([]);
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

    const TOTAL_QUESTIONS = 10;

    const generateQuestion = () => {
        const randomItem = NATO_ALPHABET[Math.floor(Math.random() * NATO_ALPHABET.length)];

        // Generate 3 distractors
        const distractors = NATO_ALPHABET
            .filter(item => item.letter !== randomItem.letter)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(item => item.code);

        const allOptions = [...distractors, randomItem.code].sort(() => 0.5 - Math.random());

        setCurrentQuestion(randomItem);
        setOptions(allOptions);
        setFeedback(null);
    };

    useEffect(() => {
        generateQuestion();
    }, []);

    const handleAnswer = (answer: string) => {
        if (!currentQuestion) return;

        if (answer === currentQuestion.code) {
            setScore(s => s + 1);
            setFeedback('correct');
        } else {
            setFeedback('wrong');
        }

        setTimeout(() => {
            if (questionCount + 1 >= TOTAL_QUESTIONS) {
                setGameState('finished');
            } else {
                setQuestionCount(c => c + 1);
                generateQuestion();
            }
        }, 800);
    };

    if (gameState === 'finished') {
        const percentage = (score / TOTAL_QUESTIONS) * 100;
        let message = "Continuez l'entraînement.";
        if (percentage === 100) message = "Parfait ! Soldat d'élite. 🎖️";
        else if (percentage >= 80) message = "Très bon travail.";
        else if (percentage >= 50) message = "Encore des efforts.";

        return (
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center animate-in zoom-in-95">
                <div className="text-6xl mb-4">
                    {percentage >= 80 ? '🏆' : '📝'}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Terminé !</h2>
                <p className="text-4xl font-black text-milo-kaki-600 mb-2">{score}/{TOTAL_QUESTIONS}</p>
                <p className="text-gray-500 mb-8">{message}</p>

                <div className="grid gap-3">
                    <button
                        onClick={() => {
                            setScore(0);
                            setQuestionCount(0);
                            setGameState('playing');
                            generateQuestion();
                        }}
                        className="w-full py-3 bg-milo-kaki-600 text-white rounded-xl font-bold hover:bg-milo-kaki-700 transition"
                    >
                        Recommencer
                    </button>
                    <button
                        onClick={onExit}
                        className="w-full py-3 text-gray-500 hover:bg-gray-50 rounded-xl transition"
                    >
                        Retour Menu
                    </button>
                </div>
            </div>
        );
    }

    if (!currentQuestion) return <div>Chargement...</div>;

    return (
        <div className="animate-in fade-in">
            <div className="flex justify-between items-center mb-6 text-sm font-medium text-gray-400">
                <button onClick={onExit}>Annuler</button>
                <span>Question {questionCount + 1}/{TOTAL_QUESTIONS}</span>
            </div>

            <div className="bg-white p-12 rounded-3xl shadow-sm border border-stone-200 text-center mb-8 relative overflow-hidden">
                <div className="text-8xl font-black text-gray-800">
                    {currentQuestion.letter}
                </div>
                {feedback === 'correct' && (
                    <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center">
                        <span className="text-green-600 font-bold text-xl">Correct !</span>
                    </div>
                )}
                {feedback === 'wrong' && (
                    <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
                        <span className="text-red-500 font-bold text-xl">Loupé... ({currentQuestion.code})</span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => !feedback && handleAnswer(opt)}
                        disabled={!!feedback}
                        className={`py-4 rounded-xl font-bold text-lg shadow-sm border-2 transition-all
                            ${feedback && opt === currentQuestion.code
                                ? 'bg-green-100 border-green-500 text-green-700'
                                : feedback && opt !== currentQuestion.code // if feedback is present, disable hover effects essentially
                                    ? 'bg-gray-50 border-gray-100 text-gray-300'
                                    : 'bg-white border-stone-100 text-gray-700 hover:border-milo-kaki-400 hover:text-milo-kaki-700 active:scale-95'
                            }
                        `}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
