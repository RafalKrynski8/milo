'use client';

import { useState, useEffect } from 'react';
import CognitiveShell from '../components/CognitiveShell';

export default function ReasoningTestPage() {
    return (
        <CognitiveShell
            title="Raisonnement Logique"
            description="Lisez les affirmations et déduisez la relation. Qui est le plus GRAND (ou autre critère) ?"
            icon="⚖️"
            questionsCount={10}
            xpPerQuestion={25}
        >
            {({ onComplete, onProgress }) => (
                <ReasoningGame onComplete={onComplete} onProgress={onProgress} />
            )}
        </CognitiveShell>
    );
}

// Data
const NAMES = ['Pierre', 'Paul', 'Jacques', 'Marie', 'Sophie', 'Julie', 'Marc', 'Lucas', 'Léa', 'Chloé'];
const OBJECTS = ['La Tour A', 'La Tour B', 'La Tour C', 'Le Camion X', 'Le Camion Y', 'Le Camion Z'];

type QuestionType = {
    statements: string[];
    question: string;
    options: string[];
    correctOption: string;
};

function ReasoningGame({
    onComplete,
    onProgress
}: {
    onComplete: (score: number) => void;
    onProgress: (val: number) => void;
}) {
    const [qIndex, setQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [currentQ, setCurrentQ] = useState<QuestionType | null>(null);

    const QUESTIONS_TOTAL = 10;

    const generateQuestion = () => {
        // Mode 1: Who is bigger/smaller/faster?
        // Simple Transitive: A > B, B > C => Who is biggest? A.

        // Pick 3 unique names
        const shuffledNames = [...NAMES].sort(() => 0.5 - Math.random()).slice(0, 3);
        const [A, B, C] = shuffledNames;

        // Randomized attributes
        const attributes = [
            { adj: 'grand', verb: 'plus', noun: 'Taille' },
            { adj: 'rapide', verb: 'plus', noun: 'Vitesse' },
            { adj: 'fort', verb: 'plus', noun: 'Force' },
            { adj: 'âgé', verb: 'plus', noun: 'Âge' }
        ];
        const attr = attributes[Math.floor(Math.random() * attributes.length)];

        // Logic variants
        // 1. A > B, B > C (Direct)
        // 2. A > B, C < B (Indirect)
        // Let's implement Type 1 for MVP simplicity but with scrambling statements

        // We establish truth: A > B > C
        // Statements:
        // "A est plus {adj} que B"
        // "B est plus {adj} que C"

        const s1 = `${A} est ${attr.verb} ${attr.adj} que ${B}`;
        const s2 = `${B} est ${attr.verb} ${attr.adj} que ${C}`;

        // Scramble statements
        const statements = Math.random() > 0.5 ? [s1, s2] : [s2, s1];

        // Question: Who is the "most" or "least"?
        const askMost = Math.random() > 0.5;
        const question = askMost
            ? `Qui est le plus ${attr.adj} ?`
            : `Qui est le moins ${attr.adj} ?`;

        const correctOption = askMost ? A : C;

        setCurrentQ({
            statements,
            question,
            options: shuffledNames, // All 3 names
            correctOption
        });
    };

    useEffect(() => {
        generateQuestion();
    }, []);

    const handleAnswer = (answer: string) => {
        const isCorrect = answer === currentQ?.correctOption;
        if (isCorrect) setScore(s => s + 1);

        const next = qIndex + 1;
        setQIndex(next);
        onProgress(next);

        if (next < QUESTIONS_TOTAL) {
            generateQuestion();
        } else {
            onComplete(isCorrect ? score + 1 : score);
        }
    };

    if (!currentQ) return null;

    return (
        <div className="max-w-xl mx-auto mt-12 bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center animate-in zoom-in duration-300">

            <div className="space-y-6 w-full mb-12">
                {currentQ.statements.map((stmt, i) => (
                    <div key={i} className="bg-stone-50 p-4 rounded-xl border-l-4 border-milo-blue-400 text-lg font-medium text-gray-800">
                        {stmt}
                    </div>
                ))}
            </div>

            <h3 className="text-h3 font-bold text-gray-900 mb-8 w-full text-center border-b pb-4">
                {currentQ.question}
            </h3>

            <div className="grid grid-cols-3 gap-4 w-full">
                {currentQ.options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="bg-white hover:bg-milo-blue-50 border-2 border-stone-200 hover:border-milo-blue-500 text-gray-700 hover:text-milo-blue-700 font-bold py-4 rounded-xl transition-all"
                    >
                        {opt}
                    </button>
                ))}
            </div>

        </div>
    );
}
