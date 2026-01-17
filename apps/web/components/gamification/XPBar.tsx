export default function XPBar({ xp, level }: { xp: number; level: number }) {
    // Simple level formula: Each level is 100 XP
    const progress = xp % 100;

    return (
        <div className="flex items-center gap-3 w-full max-w-xs">
            <div className="w-8 h-8 rounded-full bg-milo-kaki-600 text-white flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-milo-kaki-100">
                {level}
            </div>
            <div className="flex-1 h-3 bg-stone-200 rounded-full overflow-hidden shadow-inner">
                <div
                    className="h-full bg-milo-kaki-500 transition-all duration-1000 ease-out rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <span className="text-xs text-stone-500 font-medium font-mono min-w-[3ch] text-right">
                {xp} XP
            </span>
        </div>
    );
}
