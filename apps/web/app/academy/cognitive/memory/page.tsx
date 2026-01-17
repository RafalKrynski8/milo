'use client';

import { useState, useEffect } from 'react';
import CognitiveShell from '../components/CognitiveShell';

export default function MemoryTestPage() {
    return (
        <CognitiveShell
            title="Mémoire des Mots"
            description="Mémorisez l'ordre des catégories (Règles). Ensuite, vérifiez si la série de mots correspond à cet ordre."
            icon="🧠"
            questionsCount={6}
            xpPerQuestion={25}
        >
            {({ onComplete, onProgress }) => (
                <MemoryGame onComplete={onComplete} onProgress={onProgress} />
            )}
        </CognitiveShell>
    );
}

// Data
const CATEGORIES = {
    'PAYS': ['Belgique', 'France', 'Suisse', 'Canada', 'Italie', 'Espagne', 'Japon', 'Brésil'],
    'VÊTEMENTS': ['Pantalon', 'Chemise', 'Veste', 'Chaussette', 'Pull', 'Écharpe', 'Bonnet'],
    'OUTILS': ['Marteau', 'Tournevis', 'Pince', 'Scie', 'Clé', 'Perceuse', 'Hache'],
    'ANIMAUX': ['Chien', 'Chat', 'Oiseau', 'Lion', 'Tigre', 'Poisson', 'Cheval'],
    'FRUITS': ['Pomme', 'Banane', 'Orange', 'Fraise', 'Raisin', 'Poire', 'Citron']
};

type CategoryKey = keyof typeof CATEGORIES;

function MemoryGame({
    onComplete,
    onProgress
}: {
    onComplete: (score: number) => void;
    onProgress: (val: number) => void;
}) {
    const [step, setStep] = useState<'memorize' | 'challenge'>('memorize');
    const [rules, setRules] = useState<CategoryKey[]>([]);
    const [words, setWords] = useState<string[]>([]);
    const [correctCount, setCorrectCount] = useState(0);

    const [qIndex, setQIndex] = useState(0);
    const [score, setScore] = useState(0);

    const QUESTIONS_TOTAL = 6;
    const MEMORIZE_TIME = 8000;
    const RULE_COUNT = 3;

    const generateLevel = () => {
        const keys = Object.keys(CATEGORIES) as CategoryKey[];

        // 1. Generate Rules (e.g. [PAYS, VÊTEMENTS, PAYS])
        const newRules: CategoryKey[] = [];
        for (let i = 0; i < RULE_COUNT; i++) {
            newRules.push(keys[Math.floor(Math.random() * keys.length)]);
        }
        setRules(newRules);

        // 2. Generate Words
        // For each position, decide if we match the rule or not
        let count = 0;
        const newWords = newRules.map(rule => {
            const isMatch = Math.random() > 0.4; // 60% chance of match roughly
            if (isMatch) {
                count++;
                const pool = CATEGORIES[rule];
                return pool[Math.floor(Math.random() * pool.length)];
            } else {
                // Pick a word from *another* category
                const otherKeys = keys.filter(k => k !== rule);
                const randomKey = otherKeys[Math.floor(Math.random() * otherKeys.length)];
                const pool = CATEGORIES[randomKey];
                return pool[Math.floor(Math.random() * pool.length)];
            }
        });

        setWords(newWords);
        setCorrectCount(count);
        setStep('memorize');
    };

    useEffect(() => {
        generateLevel();
    }, []);

    useEffect(() => {
        if (step === 'memorize') {
            const timer = setTimeout(() => setStep('challenge'), MEMORIZE_TIME);
            return () => clearTimeout(timer);
        }
    }, [step, qIndex]);


    const handleAnswer = (userCount: number) => {
        const isCorrect = userCount === correctCount;
        if (isCorrect) setScore(s => s + 1);

        const next = qIndex + 1;
        setQIndex(next);
        onProgress(next);

        if (next < QUESTIONS_TOTAL) {
            generateLevel();
        } else {
            onComplete(isCorrect ? score + 1 : score);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 flex flex-col items-center">

            {step === 'memorize' && (
                <div className="bg-white p-12 rounded-3xl shadow-xl text-center w-full animate-in zoom-in">
                    <h3 className="text-gray-400 font-bold tracking-widest uppercase mb-8">Mémorisez l'Ordre</h3>
                    <div className="flex justify-between items-center gap-4">
                        {rules.map((rule, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-milo-blue-100 text-milo-blue-600 flex items-center justify-center font-bold text-sm">
                                    {i + 1}
                                </span>
                                <span className="text-xl font-black text-gray-800 border-2 border-stone-100 px-4 py-2 rounded-xl w-full">
                                    {rule}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-milo-blue-500 animate-[width_8s_linear_forwards] w-full origin-left" />
                    </div>
                </div>
            )}

            {step === 'challenge' && (
                <div className="w-full animate-in fade-in slide-in-from-bottom-8">
                    <h3 className="text-lead text-gray-600 text-center font-medium mb-8">Combien de mots correspondent à leur règle ?</h3>

                    {/* Show Words */}
                    <div className="flex justify-between items-center gap-4 mb-12">
                        {words.map((word, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center font-bold text-xs">
                                    {i + 1}
                                </span>
                                <span className="text-xl font-bold text-gray-900 bg-white shadow-sm border px-4 py-3 rounded-xl w-full text-center">
                                    {word}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Input Options (0, 1, 2, 3) */}
                    <div className="grid grid-cols-4 gap-4">
                        {[0, 1, 2, 3].map((num) => (
                            <button
                                key={num}
                                onClick={() => handleAnswer(num)}
                                className="bg-white py-6 rounded-2xl shadow-sm border-2 border-transparent hover:border-milo-blue-400 hover:text-milo-blue-600 text-3xl font-black text-gray-400 transition-all"
                            >
                                {num}
                            </button>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}
