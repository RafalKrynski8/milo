'use client';

import { useState, useEffect } from "react";
import { addXP } from "../actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
// Assuming canvas-confetti is not installed, I will omit the call or wrap in try/catch or just use CSS animation.
// I'll stick to CSS for simplicity to avoid deps.

type Rank = Tables<'ranks'>;

export default function GradesGame({ ranks }: { ranks: Rank[] }) {
    const router = useRouter();
    const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
    const [currentQuestion, setCurrentQuestion] = useState<Rank | null>(null);
    const [options, setOptions] = useState<Rank[]>([]);
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [streak, setStreak] = useState(0);

    const QUESTIONS_PER_SESSION = 5;
    const XP_PER_QUESTION = 10;
    const BONUS_PERFECT = 50;

    const generateQuestion = () => {
        const randomRank = ranks[Math.floor(Math.random() * ranks.length)];
        const distractors = ranks
            .filter(r => r.id !== randomRank.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

        const allOptions = [...distractors, randomRank].sort(() => 0.5 - Math.random());

        setCurrentQuestion(randomRank);
        setOptions(allOptions);
        setFeedback(null);
    };

    const handleAnswer = (rank: Rank) => {
        if (!currentQuestion) return;

        if (rank.id === currentQuestion.id) {
            setScore(s => s + 1);
            setStreak(s => s + 1);
            setFeedback('correct');
        } else {
            setStreak(0);
            setFeedback('wrong');
        }

        setTimeout(() => {
            if (questionCount + 1 >= QUESTIONS_PER_SESSION) {
                finishGame();
            } else {
                setQuestionCount(c => c + 1);
                generateQuestion();
            }
        }, 1000);
    };

    const finishGame = async () => {
        setGameState('result');
        let totalXP = score * XP_PER_QUESTION;
        if (score === QUESTIONS_PER_SESSION) totalXP += BONUS_PERFECT;

        // Fire and forget server action
        await addXP(totalXP, 'quiz_grades', { score, total: QUESTIONS_PER_SESSION });
        router.refresh(); // Update dashboard stats in background
    };

    if (gameState === 'intro') {
        return (
            <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="bg-milo-kaki-600 h-32 flex items-center justify-center">
                    <span className="text-6xl">🎓</span>
                </div>
                <div className="p-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Quiz des Grades</h1>
                    <p className="text-gray-600 mb-6">
                        Prouve que tu connais ta hiérarchie. 5 questions pour gagner de l'XP.
                    </p>
                    <button
                        onClick={() => {
                            setGameState('playing');
                            generateQuestion();
                        }}
                        className="w-full py-4 bg-milo-kaki-600 text-white rounded-xl font-bold text-lg hover:scale-[1.02] transition shadow-lg"
                    >
                        Commencer
                    </button>
                    <Link href="/dashboard" className="block mt-4 text-gray-400 text-sm hover:text-gray-600">
                        Retour Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    if (gameState === 'result') {
        const totalXP = score * XP_PER_QUESTION + (score === QUESTIONS_PER_SESSION ? BONUS_PERFECT : 0);
        return (
            <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden p-8 text-center animate-in zoom-in-95">
                <div className="text-6xl mb-4">
                    {score === QUESTIONS_PER_SESSION ? '🌟' : '👏'}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-1">Session Terminée</h2>
                <p className="text-gray-500 mb-6">Score : {score} / {QUESTIONS_PER_SESSION}</p>

                <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl mb-8">
                    <p className="text-sm text-orange-600 font-bold uppercase tracking-wider mb-1">XP Gagné</p>
                    <p className="text-4xl font-black text-orange-500">+{totalXP} XP</p>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={() => {
                            setScore(0);
                            setQuestionCount(0);
                            setStreak(0);
                            setGameState('playing');
                            generateQuestion();
                        }}
                        className="w-full py-3 bg-milo-kaki-100 text-milo-kaki-800 rounded-xl font-bold hover:bg-milo-kaki-200 transition"
                    >
                        Rejouer
                    </button>
                    <Link
                        href="/dashboard"
                        className="block w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition"
                    >
                        Terminer
                    </Link>
                </div>
            </div>
        );
    }

    if (!currentQuestion) return null;

    return (
        <div className="max-w-md mx-auto px-4">
            {/* Header / Progress */}
            <div className="flex justify-between items-center mb-6 text-sm font-bold text-gray-400">
                <span className="bg-stone-200 px-3 py-1 rounded-full text-stone-600">
                    Q {questionCount + 1} / {QUESTIONS_PER_SESSION}
                </span>
                <span className="flex items-center gap-1 text-orange-500">
                    🔥 {streak}
                </span>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-3xl shadow-lg border border-stone-100 overflow-hidden mb-6 relative min-h-[200px] flex flex-col items-center justify-center p-8 text-center">
                {/* Feedback Overlay */}
                {feedback && (
                    <div className={`absolute inset-0 flex items-center justify-center z-10 ${feedback === 'correct' ? 'bg-green-500/90' : 'bg-red-500/90'}`}>
                        <span className="text-white text-3xl font-bold animate-in zoom-in">
                            {feedback === 'correct' ? 'Correct !' : 'Incorrect !'}
                        </span>
                    </div>
                )}

                <div className="mb-4">
                    <span className="text-xs uppercase tracking-widest text-milo-kaki-500 font-bold">Grade</span>
                </div>

                {/* Normally we display Image here if available, else Abbreviation */}
                {currentQuestion.image_url ? (
                    <img src={currentQuestion.image_url} alt="Grade" className="h-32 object-contain" />
                ) : (
                    <div className="text-5xl font-black text-gray-800 tracking-tighter">
                        {currentQuestion.abbreviation}
                    </div>
                )}
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3">
                {options.map((rank) => (
                    <button
                        key={rank.id}
                        onClick={() => !feedback && handleAnswer(rank)}
                        disabled={!!feedback}
                        className={`p-4 rounded-xl font-bold text-left shadow-sm border-2 transition-all relative overflow-hidden group
                             ${feedback && rank.id === currentQuestion.id
                                ? 'bg-green-100 border-green-500 text-green-700'
                                : feedback && rank.id !== currentQuestion.id && feedback === 'wrong' // Highlight wrong answer if chosen? No, just mute.
                                    ? 'opacity-50'
                                    : 'bg-white border-stone-100 text-gray-700 hover:border-milo-kaki-400 hover:text-milo-kaki-700 active:scale-95'
                            }
                        `}
                    >
                        <span className="relative z-10">{rank.name}</span>
                        {/* Hover effect gradient */}
                        <div className="absolute inset-0 bg-milo-kaki-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                ))}
            </div>
        </div>
    );
}
