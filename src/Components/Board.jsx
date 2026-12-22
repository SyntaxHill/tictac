import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6],            // Diagonals
];

const getWinResult = (squares) => {
    for (const line of WIN_PATTERNS) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return { winner: squares[a], line };
        }
    }
    return null;
};

/* Animated Vector Marks */
const MarkX = ({ isGhost = false }) => (
    <svg viewBox="0 0 100 100" className="h-12 w-12 sm:h-16 sm:w-16 overflow-visible">
        <line
            x1="22" y1="22" x2="78" y2="78"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            className={isGhost ? '' : 'animate-draw-x1'}
        />
        <line
            x1="78" y1="22" x2="22" y2="78"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            className={isGhost ? '' : 'animate-draw-x2'}
        />
    </svg>
);

const MarkO = ({ isGhost = false }) => (
    <svg viewBox="0 0 100 100" className="h-12 w-12 sm:h-16 sm:w-16 overflow-visible">
        <circle
            cx="50" cy="50" r="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className={isGhost ? '' : 'animate-draw-o'}
        />
    </svg>
);

const Board = ({
    board: externalBoard,
    whosTurn: externalTurn,
    winningLine: externalWinLine,
    onCellClick,
    onReset,
}) => {
    // Fallback internal state so the board works immediately on its own
    const [internalBoard, setInternalBoard] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const isControlled = externalBoard !== undefined;
    const squares = isControlled ? externalBoard : internalBoard;
    const currentTurn = isControlled ? externalTurn : (xIsNext ? 'X' : 'O');

    const winResult = externalWinLine
        ? { winner: squares[externalWinLine[0]], line: externalWinLine }
        : getWinResult(squares);

    const isDraw = !winResult && squares.every(Boolean);
    const gameOver = Boolean(winResult || isDraw);

    const handleSelect = (index) => {
        if (squares[index] || gameOver) return;

        if (onCellClick) {
            onCellClick(index);
        }
        if (!isControlled) {
            const next = [...internalBoard];
            next[index] = currentTurn;
            setInternalBoard(next);
            setXIsNext(!xIsNext);
        }
    };

    const handleReset = () => {
        if (onReset) onReset();
        if (!isControlled) {
            setInternalBoard(Array(9).fill(null));
            setXIsNext(true);
        }
    };

    return (
        <section
            aria-label="Game board"
            className="relative w-full max-w-md mx-auto overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
            {/* Ambient Radial Glow matching active player */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl transition-colors duration-700 ${winResult?.winner === 'O' || (!winResult && currentTurn === 'O')
                        ? 'bg-cyan-500/15'
                        : 'bg-amber-500/15'
                    }`}
            />

            {/* Header */}
            <div className="relative mb-6 flex items-center justify-between gap-3">
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Arena Grid
                    </p>
                    <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-white">
                        {winResult
                            ? `Player ${winResult.winner} Wins!`
                            : isDraw
                                ? 'Match Drawn'
                                : 'Make your move'}
                    </h3>
                </div>

                {/* Dynamic Status Pill */}
                {winResult ? (
                    <span className="animate-pop inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3.5 py-1.5 text-xs font-bold text-emerald-300 shadow-sm shadow-emerald-500/10">
                        <Sparkles size={14} />
                        Victory
                    </span>
                ) : (
                    <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${currentTurn === 'X'
                                ? 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                                : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                            }`}
                    >
                        <span
                            className={`h-2 w-2 rounded-full animate-pulse ${currentTurn === 'X' ? 'bg-amber-400' : 'bg-cyan-400'
                                }`}
                        />
                        {isDraw ? 'Board Full' : `${currentTurn}'s Turn`}
                    </span>
                )}
            </div>

            {/* 3x3 Board Grid */}
            <div
                id="Boards"
                role="group"
                aria-label="Tic Tac Toe Grid"
                className="relative grid grid-cols-3 gap-3 sm:gap-3.5 rounded-2xl bg-slate-950/60 p-3 border border-slate-800/80 shadow-inner"
            >
                {squares.map((value, index) => {
                    const isWinningCell = winResult?.line.includes(index);
                    const isEmpty = !value;

                    return (
                        <button
                            key={index}
                            type="button"
                            disabled={!isEmpty || gameOver}
                            onClick={() => handleSelect(index)}
                            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}${value ? `, occupied by ${value}` : ''
                                }`}
                            className={`group relative aspect-square flex items-center justify-center rounded-xl sm:rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${isWinningCell
                                    ? value === 'X'
                                        ? 'scale-[1.03] border-amber-400 bg-amber-400/20 text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.35)]'
                                        : 'scale-[1.03] border-cyan-400 bg-cyan-400/20 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.35)]'
                                    : value === 'X'
                                        ? 'border-amber-400/35 bg-slate-800/95 text-amber-400 shadow-md'
                                        : value === 'O'
                                            ? 'border-cyan-400/35 bg-slate-800/95 text-cyan-400 shadow-md'
                                            : gameOver
                                                ? 'border-slate-800/60 bg-slate-900/40 opacity-50 cursor-not-allowed'
                                                : 'border-slate-800 bg-slate-800/60 hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-800 hover:shadow-lg active:translate-y-0 active:scale-95 cursor-pointer'
                                }`}
                        >
                            {/* Placed Animated SVG Mark */}
                            {value === 'X' && (
                                <div className="drop-shadow-[0_0_10px_rgba(251,191,36,0.45)]">
                                    <MarkX />
                                </div>
                            )}
                            {value === 'O' && (
                                <div className="drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]">
                                    <MarkO />
                                </div>
                            )}

                            {/* Subtle Hover Ghost Preview on Empty Cells */}
                            {isEmpty && !gameOver && (
                                <div
                                    className={`pointer-events-none opacity-0 scale-75 transition-all duration-200 group-hover:opacity-25 group-hover:scale-95 ${currentTurn === 'X' ? 'text-amber-400' : 'text-cyan-400'
                                        }`}
                                >
                                    {currentTurn === 'X' ? <MarkX isGhost /> : <MarkO isGhost />}
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Footer / Reset Control */}
            <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
                <span>
                    {gameOver
                        ? 'Round complete — play again?'
                        : 'Click any open tile to place your mark'}
                </span>

                {squares.some(Boolean) && (
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-700 hover:text-white cursor-pointer"
                    >
                        <RotateCcw size={13} />
                        Reset
                    </button>
                )}
            </div>
        </section>
    );
};

export default Board;