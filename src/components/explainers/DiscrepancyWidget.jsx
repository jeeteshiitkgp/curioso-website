"use client";

import { useState } from 'react';
import { Check, X } from 'lucide-react';

// 12 students, each belonging to 2 of 4 overlapping school clubs (6 students per club)
const STUDENTS = [
  { id: 1, name: 'S01', clubs: ['Math', 'Track'] },
  { id: 2, name: 'S02', clubs: ['Math', 'Track'] },
  { id: 3, name: 'S03', clubs: ['Math', 'Music'] },
  { id: 4, name: 'S04', clubs: ['Math', 'Music'] },
  { id: 5, name: 'S05', clubs: ['Math', 'Debate'] },
  { id: 6, name: 'S06', clubs: ['Math', 'Debate'] },
  { id: 7, name: 'S07', clubs: ['Debate', 'Music'] },
  { id: 8, name: 'S08', clubs: ['Debate', 'Music'] },
  { id: 9, name: 'S09', clubs: ['Debate', 'Track'] },
  { id: 10, name: 'S10', clubs: ['Debate', 'Track'] },
  { id: 11, name: 'S11', clubs: ['Music', 'Track'] },
  { id: 12, name: 'S12', clubs: ['Music', 'Track'] },
];

const CLUBS = ['Math', 'Debate', 'Music', 'Track'];

// Initial coin-flip sample (shows realistic clumping: Math 5 vs 1 -> imbalance 4)
const INITIAL_RANDOM = ['A', 'A', 'A', 'A', 'A', 'B', 'B', 'A', 'B', 'B', 'B', 'A'];

// Guided discrepancy-minimizing assignment: every pair splits A / B -> 3 vs 3 in all 4 clubs (imbalance 0)
const BALANCED_ASSIGNMENT = ['A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B', 'A', 'B'];

function computeClubStats(assignments) {
  return CLUBS.map((club) => {
    let a = 0;
    let b = 0;
    STUDENTS.forEach((student, idx) => {
      if (student.clubs.includes(club)) {
        if (assignments[idx] === 'A') a += 1;
        else b += 1;
      }
    });
    return { club, a, b, imbalance: Math.abs(a - b) };
  });
}

export default function DiscrepancyWidget() {
  const [mode, setMode] = useState('random'); // 'random' | 'guided'
  const [assignments, setAssignments] = useState(INITIAL_RANDOM);
  const [flipCount, setFlipCount] = useState(1);

  const clubStats = computeClubStats(assignments);
  const worstImbalance = Math.max(...clubStats.map((c) => c.imbalance));
  const isBalanced = worstImbalance <= 1;

  const handleRandomFlip = () => {
    setMode('random');
    setFlipCount((c) => c + 1);
    // Generate a fresh random coin-flip split; retry once if it accidentally lands on 0
    let next = STUDENTS.map(() => (Math.random() < 0.5 ? 'A' : 'B'));
    if (Math.max(...computeClubStats(next).map((c) => c.imbalance)) === 0) {
      next[0] = next[0] === 'A' ? 'B' : 'A';
      next[2] = next[2] === 'A' ? 'B' : 'A';
    }
    setAssignments(next);
  };

  const handleGuidedBalance = () => {
    setMode('guided');
    setAssignments(BALANCED_ASSIGNMENT);
  };

  return (
    <div className="my-8 sm:my-10 rounded-2xl bg-white text-slate-900 border-2 border-slate-900 shadow-md overflow-hidden not-prose">
      {/* Header & Single Clean Button Toggle */}
      <div className="px-4 sm:px-6 py-4 bg-slate-50 border-b-2 border-slate-900 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            Interactive Math Model (Combinatorial Discrepancy)
          </p>
          <p className="text-sm sm:text-base font-extrabold text-slate-900">
            Split 12 students across 4 overlapping clubs into Team A and Team B
          </p>
        </div>

        <div className="inline-flex border-2 border-slate-900 rounded-lg overflow-hidden shrink-0 self-start md:self-auto bg-white">
          <button
            type="button"
            onClick={handleRandomFlip}
            className={`px-3.5 py-2 text-xs font-bold border-r border-slate-900 cursor-pointer transition-colors ${
              mode === 'random'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            Flip Coins Randomly{mode === 'random' ? ` (#${flipCount})` : ''}
          </button>
          <button
            type="button"
            onClick={handleGuidedBalance}
            className={`px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
              mode === 'guided'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            Guided Balance
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Club Imbalance Bars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {clubStats.map((stat) => (
            <div
              key={stat.club}
              className={`rounded-xl p-3 border ${
                stat.imbalance >= 2
                  ? 'border-slate-900 bg-slate-100'
                  : 'border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                <span>{stat.club}</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-slate-900 bg-white">
                  Gap: {stat.imbalance}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-slate-600">
                <span>Team A: {stat.a}</span>
                <span>Team B: {stat.b}</span>
              </div>
              <div className="mt-1.5 h-2 w-full bg-slate-200 rounded-full overflow-hidden flex">
                <div
                  className="bg-slate-900 h-full transition-all duration-300"
                  style={{ width: `${(stat.a / 6) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 12-Student Grid */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            12 Students (Solid = Team A, White = Team B)
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {STUDENTS.map((student, idx) => {
              const team = assignments[idx];
              const isA = team === 'A';
              return (
                <div
                  key={student.id}
                  className={`rounded-lg px-2.5 py-2 border-2 transition-colors ${
                    isA
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-900 border-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-extrabold font-mono">
                    <span>{student.name}</span>
                    <span>{team}</span>
                  </div>
                  <div
                    className={`text-[10px] mt-1 font-medium truncate ${
                      isA ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {student.clubs.join(' + ')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verdict Strip */}
        <div className="rounded-xl border-2 border-slate-900 p-4 bg-slate-50 flex items-start gap-3">
          <div className="w-7 h-7 rounded-md bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5">
            {isBalanced ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-900">
              {mode === 'guided'
                ? `WORST CLUB IMBALANCE: ${worstImbalance} (EVERY CLUB SPLIT 3 VS 3)`
                : `WORST CLUB IMBALANCE: ${worstImbalance} (RANDOM COIN CLUMPING)`}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
              {mode === 'guided'
                ? 'By coordinating picks across overlapping clubs instead of flipping independent coins, every club lands on an exact 3 vs 3 split with zero lopsided groups.'
                : 'Fair coins are unbiased on average, yet random streaks routinely stack one club heavily onto Team A or Team B. Click Flip Coins Randomly again to see how often lopsided gaps show up.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
