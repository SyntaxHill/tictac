import { useState, useEffect, useCallback } from 'react';
import Status from './Components/Status';
import Board from './Components/Board';
import Options from './Components/Options';

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6],            // Diagonals
];

// Check for a winner and return both winner ('X' | 'O') and winning indices
function calculateWinner(squares) {
    for (const line of WIN_PATTERNS) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return { winner: squares[a], line };
        }
    }
    return null;
}

// Minimax algorithm so the Bot ('O') plays optimally
function getBestBotMove(squares) {
    const minimax = (boardState, depth, isMaximizing) => {
        const result = calculateWinner(boardState);
        if (result?.winner === 'O') return 10 - depth;
        if (result?.winner === 'X') return depth - 10;
        if (boardState.every(Boolean)) return 0;

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (!boardState[i]) {
                    boardState[i] = 'O';
                    bestScore = Math.max(bestScore, minimax(boardState, depth + 1, false));
                    boardState[i] = null;
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (!boardState[i]) {
                    boardState[i] = 'X';
                    bestScore = Math.min(bestScore, minimax(boardState, depth + 1, true));
                    boardState[i] = null;
                }
            }
            return bestScore;
        }
    };

    let bestMove = -1;
    let bestScore = -Infinity;
    const copy = [...squares];

    for (let i = 0; i < 9; i++) {
        if (!copy[i]) {
            copy[i] = 'O';
            const score = minimax(copy, 0, false);
            copy[i] = null;
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }
    return bestMove;
}

// Format seconds into MM:SS
function formatTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
}

export default function App() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [whosTurn, setWhosTurn] = useState('X');
    const [mode, setMode] = useState('pvp'); // 'pvp' | 'ai'
    const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
    const [seconds, setSeconds] = useState(0);
    const [roundRecorded, setRoundRecorded] = useState(false);

    const winResult = calculateWinner(board);
    const isDraw = !winResult && board.every(Boolean);
    const isGameOver = Boolean(winResult || isDraw);
    const moveCount = board.filter(Boolean).length;

    // 1. Live Timer: Runs once the first move is made, pauses when game ends
    useEffect(() => {
        if (moveCount === 0 || isGameOver) return;

        const timer = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [moveCount, isGameOver]);

    // 2. Scoreboard Updater: Records win or draw once per round
    useEffect(() => {
        if (!isGameOver || roundRecorded) return;

        if (winResult) {
            setScores((prev) => ({
                ...prev,
                [winResult.winner]: prev[winResult.winner] + 1,
            }));
        } else if (isDraw) {
            setScores((prev) => ({
                ...prev,
                draws: prev.draws + 1,
            }));
        }
        setRoundRecorded(true);
    }, [isGameOver, winResult, isDraw, roundRecorded]);

    // 3. Handle Human Move
    const handleCellClick = useCallback(
        (index) => {
            if (board[index] || isGameOver) return;
            if (mode === 'ai' && whosTurn === 'O') return; // Prevent clicking during bot's turn

            const nextBoard = [...board];
            nextBoard[index] = whosTurn;
            setBoard(nextBoard);
            setWhosTurn((prev) => (prev === 'X' ? 'O' : 'X'));
        },
        [board, isGameOver, mode, whosTurn]
    );

    // 4. Bot Move Trigger (fires 350ms after X moves in 'ai' mode)
    useEffect(() => {
        if (mode !== 'ai' || whosTurn !== 'O' || isGameOver) return;

        const botTimeout = setTimeout(() => {
            const botIndex = getBestBotMove(board);
            if (botIndex !== -1) {
                const nextBoard = [...board];
                nextBoard[botIndex] = 'O';
                setBoard(nextBoard);
                setWhosTurn('X');
            }
        }, 350);

        return () => clearTimeout(botTimeout);
    }, [mode, whosTurn, isGameOver, board]);

    // 5. Reset Board for a New Round
    const handleReset = () => {
        setBoard(Array(9).fill(null));
        setWhosTurn('X');
        setSeconds(0);
        setRoundRecorded(false);
    };

    // 6. Switch Mode (PvP <-> vs Bot) and start fresh
    const handleModeChange = (newMode) => {
        if (newMode === mode) return;
        setMode(newMode);
        setScores({ X: 0, O: 0, draws: 0 });
        handleReset();
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-28 pb-12 px-4 sm:px-8">
            <Status
                whosTurn={whosTurn}
                timeElapsed={formatTime(seconds)}
                moveCount={moveCount}
            />

            <main className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
                <Board
                    board={board}
                    whosTurn={whosTurn}
                    winningLine={winResult?.line || null}
                    onCellClick={handleCellClick}
                    onReset={handleReset}
                />

                <Options
                    onReset={handleReset}
                    scores={scores}
                    mode={mode}
                    onModeChange={handleModeChange}
                />
            </main>
        </div>
    );
}