'use client';

import { useState, useEffect } from 'react';
import CognitiveShell from '../components/CognitiveShell';

type Operation = {
    exp: string;
    val: number;
};

type Step = 'show_A' | 'show_B' | 'input';

export default function NumericTestPage() {
    return (
        <CognitiveShell
            title="Aisance Numérique"
            description="Une première opération est présentée. Calculez mentalement la solution et retenez-la. Une seconde opération suit. Comparez-les : Laquelle est la plus GRANDE ?"
            icon="🔢"
            questionsCount={10}
            xpPerQuestion={15}
        >
            {({ onComplete, onProgress }) => (
                <NumericGame onComplete={onComplete} onProgress={onProgress} />
            )}
        </CognitiveShell>
    );
}

function NumericGame({
    onComplete,
    onProgress
}: {
    onComplete: (score: number) => void;
    onProgress: (val: number) => void;
}) {
    // Game State
    const [qIndex, setQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [step, setStep] = useState<Step>('show_A');

    // Current Data
    const [opA, setOpA] = useState<Operation>({ exp: '', val: 0 });
    const [opB, setOpB] = useState<Operation>({ exp: '', val: 0 });

    const QUESTION_TIME_MS = 2000; // Time to show each operation
    const QUESTIONS_TOTAL = 10;

    // Generators
    const generateOp = (): Operation => {
        const type = Math.random() > 0.5 ? 'sum' : 'mult'; // Simple sums or multiplications
        if (type === 'sum') {
            const a = Math.floor(Math.random() * 40) + 1;
            const b = Math.floor(Math.random() * 40) + 1;
            return { exp: `${a} + ${b}`, val: a + b };
        } else {
            const a = Math.floor(Math.random() * 9) + 2;
            const b = Math.floor(Math.random() * 9) + 2;
            return { exp: `${a} x ${b}`, val: a * b };
        }
    };

    const nextQuestion = () => {
        if (qIndex >= QUESTIONS_TOTAL) {
            onComplete(score);
            return;
        }

        const newA = generateOp();
        const newB = generateOp();
        // Ensure they are not too obvious? No, randomness is fine for now.

        setOpA(newA);
        setOpB(newB);
        setStep('show_A');

        // Timer Logic handled in useEffect
    };

    // Init
    useEffect(() => {
        nextQuestion();
    }, []); // Run once on mount

    // Timer Sequencing
    useEffect(() => {
        if (step === 'show_A') {
            const timer = setTimeout(() => setStep('show_B'), QUESTION_TIME_MS);
            return () => clearTimeout(timer);
        }
        if (step === 'show_B') {
            const timer = setTimeout(() => setStep('input'), QUESTION_TIME_MS);
            return () => clearTimeout(timer);
        }
    }, [step, qIndex]);


    const handleAnswer = (choice: 'A' | 'B' | 'E') => {
        let isCorrect = false;
        if (choice === 'A' && opA.val > opB.val) isCorrect = true;
        if (choice === 'B' && opB.val > opA.val) isCorrect = true;
        if (choice === 'E' && opA.val === opB.val) isCorrect = true;

        if (isCorrect) setScore(s => s + 1);

        // Move next
        const nextIdx = qIndex + 1;
        setQIndex(nextIdx);
        onProgress(nextIdx);

        if (nextIdx < QUESTIONS_TOTAL) {
            nextQuestion();
        } else {
            onComplete(isCorrect ? score + 1 : score);
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-12 bg-white rounded-3xl shadow-xl min-h-[400px] flex flex-col justify-center items-center p-8 relative overflow-hidden">

            {/* Step 1: Op A */}
            {step === 'show_A' && (
                <div className="animate-in zoom-in duration-300 text-center">
                    <span className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-4 block">Opération 1</span>
                    <div className="text-6xl font-black text-gray-900">{opA.exp}</div>
                </div>
            )}

            {/* Step 2: Op B */}
            {step === 'show_B' && (
                <div className="animate-in zoom-in duration-300 text-center">
                    <span className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-4 block">Opération 2</span>
                    <div className="text-6xl font-black text-gray-900">{opB.exp}</div>
                </div>
            )}

            {/* Step 3: Input */}
            {step === 'input' && (
                <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-300">
                    <p className="text-lead text-gray-600 mb-8 text-center font-medium">Laquelle est la plus GRANDE ?</p>
                    <div className="grid grid-cols-3 gap-4">
                        <button
                            onClick={() => handleAnswer('A')}
                            className="bg-stone-100 hover:bg-milo-blue-100 hover:text-milo-blue-700 hover:border-milo-blue-300 border-2 border-transparent p-6 rounded-2xl flex flex-col items-center gap-2 transition-all group"
                        >
                            <span className="text-4xl group-hover:scale-110 transition">☝️</span>
                            <span className="font-bold">La Première</span>
                        </button>

                        <button
                            onClick={() => handleAnswer('E')}
                            className="bg-stone-100 hover:bg-milo-blue-100 hover:text-milo-blue-700 hover:border-milo-blue-300 border-2 border-transparent p-6 rounded-2xl flex flex-col items-center gap-2 transition-all group"
                        >
                            <span className="text-4xl group-hover:scale-110 transition">🟰</span>
                            <span className="font-bold">Égalité</span>
                        </button>

                        <button
                            onClick={() => handleAnswer('B')}
                            className="bg-stone-100 hover:bg-milo-blue-100 hover:text-milo-blue-700 hover:border-milo-blue-300 border-2 border-transparent p-6 rounded-2xl flex flex-col items-center gap-2 transition-all group"
                        >
                            <span className="text-4xl group-hover:scale-110 transition">👇</span>
                            <span className="font-bold">La Seconde</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Progress/Timer Bar for visual feedback on steps? Optional polish. */}
            {(step === 'show_A' || step === 'show_B') && (
                <div className="absolute bottom-0 left-0 h-1 bg-milo-blue-500 animate-[width_2s_linear_forwards] w-full origin-left" key={step} />
            )}
        </div>
    );
}
