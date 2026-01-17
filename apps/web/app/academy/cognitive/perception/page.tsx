'use client';

import { useState, useEffect } from 'react';
import CognitiveShell from '../components/CognitiveShell';

export default function PerceptionTestPage() {
    return (
        <CognitiveShell
            title="Détection d'Erreurs"
            description="Comparez les deux codes. Combien d'erreurs (différences) contient le deuxième par rapport au premier ?"
            icon="👁️"
            questionsCount={12}
            xpPerQuestion={15}
        >
            {({ onComplete, onProgress }) => (
                <PerceptionGame onComplete={onComplete} onProgress={onProgress} />
            )}
        </CognitiveShell>
    );
}

function PerceptionGame({
    onComplete,
    onProgress
}: {
    onComplete: (score: number) => void;
    onProgress: (val: number) => void;
}) {
    const [qIndex, setQIndex] = useState(0);
    const [score, setScore] = useState(0);

    // State for current Q
    const [refString, setRefString] = useState('');
    const [testString, setTestString] = useState('');
    const [diffCount, setDiffCount] = useState(0);

    const QUESTIONS_TOTAL = 12;

    const generateLevel = () => {
        // 1. Generate Ref String (e.g. "8A92 B7K")
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // No I, O, 0, 1 to avoid confusion? kept some for diffs.
        const len = 7 + Math.floor(Math.random() * 3); // Length 7-9

        let ref = '';
        for (let i = 0; i < len; i++) {
            ref += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        // 2. Generate Errors
        // Error count: 0, 1, 2, or 3
        const errors = Math.floor(Math.random() * 4); // 0 to 3 errors

        let test = ref.split('');
        const indicesModified: number[] = [];

        for (let k = 0; k < errors; k++) {
            // Pick random index not yet modified
            let idx = -1;
            do {
                idx = Math.floor(Math.random() * len);
            } while (indicesModified.includes(idx));

            indicesModified.push(idx);

            // Change char
            let newChar = '';
            do {
                newChar = chars.charAt(Math.floor(Math.random() * chars.length));
            } while (newChar === test[idx]);

            test[idx] = newChar;
        }

        // Insert a space somewhere for readability/complexity randomly? 
        // Let's keep it simple alphanumeric for now.

        setRefString(ref);
        setTestString(test.join(''));
        setDiffCount(errors);
    };

    useEffect(() => {
        generateLevel();
    }, []);

    const handleAnswer = (ans: number) => {
        const isCorrect = ans === diffCount;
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
        <div className="max-w-xl mx-auto mt-12 bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center animate-in zoom-in">

            <div className="flex flex-col items-center gap-4 mb-12 w-full">
                <div className="w-full text-center">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 block">Référence</span>
                    <div className="text-4xl font-mono font-black text-gray-800 bg-stone-100 py-4 rounded-xl border-2 border-transparent tracking-widest">
                        {refString}
                    </div>
                </div>

                <div className="w-full text-center">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 block">Candidat</span>
                    <div className="text-4xl font-mono font-black text-gray-800 bg-white py-4 rounded-xl border-2 border-stone-200 tracking-widest">
                        {testString}
                    </div>
                </div>
            </div>

            <h3 className="text-lead text-gray-600 font-medium mb-8">Combien d'erreurs ?</h3>

            <div className="grid grid-cols-4 gap-4 w-full">
                {[0, 1, 2, 3].map((num) => (
                    <button
                        key={num}
                        onClick={() => handleAnswer(num)}
                        className="bg-white hover:bg-milo-blue-50 border-2 border-stone-200 hover:border-milo-blue-500 text-gray-700 hover:text-milo-blue-700 font-bold text-3xl py-6 rounded-2xl transition-all"
                    >
                        {num}
                    </button>
                ))}
            </div>

        </div>
    );
}
