import { RotateCcw, Users, Cpu, Trophy } from 'lucide-react';

const Options = ({
    onReset,
    scores = { X: 0, O: 0, draws: 0 },
    mode = 'pvp',
    onModeChange,
}) => {
    return (
        <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            {/* Subtle Top Gradient Accent */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
            />

            {/* Section Header */}
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                        Control Deck
                    </p>
                    <h3 className="text-base font-bold text-zinc-100">Match & Controls</h3>
                </div>
                <Trophy size={16} className="text-emerald-400" />
            </div>

            {/* Live Scoreboard Pills */}
            <div className="mb-5 grid grid-cols-3 gap-2">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-2.5 text-center">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        Player X
                    </span>
                    <span className="mt-0.5 block font-mono text-xl font-black text-white">
                        {scores.X}
                    </span>
                </div>

                <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-2.5 text-center">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        Draws
                    </span>
                    <span className="mt-0.5 block font-mono text-xl font-black text-zinc-300">
                        {scores.draws}
                    </span>
                </div>

                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-2.5 text-center">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                        Player O
                    </span>
                    <span className="mt-0.5 block font-mono text-xl font-black text-white">
                        {scores.O}
                    </span>
                </div>
            </div>

            {/* Mode Switcher (Optional callback) */}
            {onModeChange && (
                <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-zinc-950/80 p-1">
                    <button
                        type="button"
                        onClick={() => onModeChange('pvp')}
                        className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${mode === 'pvp'
                            ? 'bg-zinc-800 text-white shadow-sm'
                            : 'text-zinc-500 hover:text-zinc-300'
                            }`}
                    >
                        <Users size={14} />
                        2 Players
                    </button>
                    <button
                        type="button"
                        onClick={() => onModeChange('ai')}
                        className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${mode === 'ai'
                            ? 'bg-zinc-800 text-white shadow-sm'
                            : 'text-zinc-500 hover:text-zinc-300'
                            }`}
                    >
                        <Cpu size={14} />
                        vs Bot
                    </button>
                </div>
            )}

            {/* Primary Reset Action */}
            <button
                id="reset"
                type="button"
                onClick={onReset}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
            >
                <RotateCcw
                    size={16}
                    strokeWidth={2.5}
                    className="transition-transform duration-300 group-hover:-rotate-180"
                />
                Reset Board
            </button>

            <p className="mt-3 text-center text-[11px] text-zinc-500">
                Clears current grid &amp; starts a fresh round
            </p>
        </aside>
    );
};

export default Options;