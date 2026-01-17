export default function StreakCounter({ streak }: { streak: number }) {
    return (
        <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold border border-orange-200">
            <span className="text-lg">🔥</span>
            <span>{streak}</span>
        </div>
    );
}
