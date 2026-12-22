import { Grid3X3, Clock, Calendar, Trophy } from 'lucide-react';

const Status = ({
    whosTurn = 'X',
    timeElapsed = '00:00',
    moveCount = 0,
}) => {
    const today = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    return (
        <header
            id="status-Bar"
            className="fixed top-0 inset-x-0 z-50 h-20 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 text-zinc-100 px-4 sm:px-8 grid grid-cols-3 items-center"
        >
            {/* Left: Brand */}
            <div className="flex items-center justify-start gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-zinc-950 shadow-md shadow-emerald-500/20">
                    <Grid3X3 size={22} strokeWidth={2.5} />
                </div>
                <h1 className="text-lg sm:text-xl font-black tracking-wider text-white">
                    TIC
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        TAC
                    </span>
                    TOE
                </h1>
            </div>

            {/* Center: Turn Pill */}
            <div className="flex items-center justify-center">
                <div className="flex items-center gap-2.5 bg-zinc-900/90 border border-white/10 px-4 py-1.5 rounded-full shadow-inner">
                    <span className="text-[11px] uppercase tracking-widest text-zinc-400 font-semibold">
                        Turn
                    </span>
                    <span
                        className={`w-7 h-7 flex items-center justify-center rounded-full font-black text-sm transition-all duration-300 ${whosTurn === 'X'
                            ? 'bg-emerald-400 text-zinc-950 shadow-[0_0_15px_rgba(52,211,153,0.5)]'
                            : 'bg-cyan-400 text-zinc-950 shadow-[0_0_15px_rgba(34,211,238,0.5)]'
                            }`}
                    >
                        {whosTurn}
                    </span>
                </div>
            </div>

            {/* Right: Stats */}
            <div className="flex items-center justify-end gap-2.5 text-sm">
                <div className="flex items-center gap-1.5 bg-zinc-900/80 border border-white/10 px-3 py-1.5 rounded-xl">
                    <Trophy size={14} className="text-emerald-400" />
                    <span className="font-mono font-bold text-zinc-100">{moveCount}/9</span>
                </div>

                <div className="flex items-center gap-1.5 bg-zinc-900/80 border border-white/10 px-3 py-1.5 rounded-xl">
                    <Clock size={14} className="text-cyan-400" />
                    <span className="font-mono font-semibold text-zinc-100">{timeElapsed}</span>
                </div>

                <div className="hidden lg:flex items-center gap-1.5 text-zinc-400 pl-2 border-l border-white/10">
                    <Calendar size={14} />
                    <span className="text-xs">{today}</span>
                </div>
            </div>
        </header>
    );
};

export default Status;