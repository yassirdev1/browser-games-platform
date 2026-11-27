"use client";
import Link from "next/link";
import { useState } from "react";
import { SaveScore } from "@/components/save-score";
type Cell = "X" | "O" | null;
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(board: Cell[]) { for (const [a,b,c] of lines) if (board[a] && board[a]===board[b] && board[a]===board[c]) return board[a]; return null; }
export default function TicTacToe() {
 const [board,setBoard]=useState<Cell[]>(Array(9).fill(null)); const [mode,setMode]=useState<"ai"|"two">("ai"); const [turn,setTurn]=useState<"X"|"O">("X"); const [wins,setWins]=useState({X:0,O:0,draw:0});
 const won=winner(board); const draw=!won&&board.every(Boolean); const done=!!won||draw;
 function play(index:number) {
  if(board[index]||done)return;
  const next=[...board]; const mark=turn; next[index]=mark; const w=winner(next);
  if(w){setBoard(next);setWins(s=>({...s,[w]:s[w]+1}));return;}
  if(next.every(Boolean)){setBoard(next);setWins(s=>({...s,draw:s.draw+1}));return;}
  if(mode==="ai"&&mark==="X"){
   const move=next.findIndex(v=>v===null); next[move]="O"; const aiWin=winner(next);
   if(aiWin)setWins(s=>({...s,O:s.O+1})); else if(next.every(Boolean))setWins(s=>({...s,draw:s.draw+1}));
   setTurn("X");
  } else setTurn(mark==="X"?"O":"X");
  setBoard(next);
 }
 function reset(){setBoard(Array(9).fill(null));setTurn("X");}
 return <main className="mx-auto min-h-screen max-w-4xl px-6 py-8"><header className="flex justify-between border-b border-white/10 pb-6"><Link href="/" className="font-black">✳ ARCADE.</Link><Link href="/leaderboard" className="text-sm text-slate-400 hover:text-white">Leaderboard ↗</Link></header><section className="mx-auto max-w-md py-12 text-center"><p className="text-xs font-bold tracking-[.25em] text-violet-300">STRATEGY CLASSIC</p><h1 className="mt-3 text-4xl font-black">Tic-Tac-Toe</h1><p className="mt-2 text-sm text-slate-400">Three in a row. Make your move.</p><div className="mt-7 flex justify-center gap-2"><button onClick={()=>{setMode("ai");reset();}} className={`rounded-full px-4 py-2 text-sm ${mode==="ai"?"bg-violet-500 text-white":"bg-white/5 text-slate-400"}`}>Vs computer</button><button onClick={()=>{setMode("two");reset();}} className={`rounded-full px-4 py-2 text-sm ${mode==="two"?"bg-violet-500 text-white":"bg-white/5 text-slate-400"}`}>Two players</button></div><div className="my-6 flex justify-center gap-8 text-sm"><span><b className="text-violet-300">X</b> {wins.X}</span><span><b className="text-cyan-300">O</b> {wins.O}</span><span className="text-slate-500">Draw {wins.draw}</span></div><div className="grid grid-cols-3 gap-3">{board.map((cell,i)=><button key={i} onClick={()=>play(i)} aria-label={`Cell ${i+1}`} className="aspect-square rounded-2xl border border-white/10 bg-white/[.04] text-5xl font-black transition hover:border-violet-400/50 hover:bg-violet-400/10">{cell&&<span className={cell==="X"?"text-violet-300":"text-cyan-300"}>{cell}</span>}</button>)}</div><p className="mt-6 min-h-6 font-semibold">{won? `${won} wins! 🎉`:draw?"It's a draw!":mode==="ai"?"Your turn (X)":`Player ${turn}'s turn`}</p>{done&&<><button onClick={reset} className="mt-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950">Play again</button><SaveScore gameSlug="tic-tac-toe" value={won==="X"?1:0}/></>}<p className="mt-8 text-xs text-slate-600">Scores are saved in guest mode. Accounts are not enabled in this MVP.</p></section></main>;
}
