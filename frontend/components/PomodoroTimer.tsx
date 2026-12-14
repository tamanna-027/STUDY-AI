
"use client";

import { useEffect, useState } from "react";

type TimerMode = "focus" | "break";

const DURATIONS = {
  focus: 25 * 60,
  break: 5 * 60,
};

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [remaining, setRemaining] = useState(DURATIONS.focus);
  const [isRunning, setIsRunning] = useState(false);

  const totalTime = DURATIONS[mode];
  const progress = ((totalTime - remaining) / totalTime) * 100;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (remaining === 0) {
      setIsRunning(false);
    }
  }, [remaining]);

  function changeMode(nextMode: TimerMode) {
    setMode(nextMode);
    setRemaining(DURATIONS[nextMode]);
    setIsRunning(false);
  }

  function resetTimer() {
    setRemaining(DURATIONS[mode]);
    setIsRunning(false);
  }

  const minutes = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (remaining % 60).toString()
    .padStart(2, "0");

  return (
    <div className="mx-3 mt-6 rounded-3xl border border-[#D7EBE7] bg-gradient-to-b from-[#F0FAF8] to-[#E5F5F1] px-4 py-6 shadow-sm">

      <div className="text-center">

        <h3 className="mt-3 text-base font-bold text-[#31566A]">
          Pomodoro Timer
        </h3>

        <p className="mt-1 text-xs text-[#78949A]">
          Make every minute count.
        </p>
      </div>

      <div className="mt-5 flex rounded-full bg-white p-1">
        <button
          onClick={() => changeMode("focus")}
          className={`flex-1 rounded-full py-2 text-[11px] font-bold transition ${
            mode === "focus"
              ? "bg-[#399B9D] text-white shadow-sm"
              : "text-[#78949A]"
          }`}
        >
          Focus
        </button>

        <button
          onClick={() => changeMode("break")}
          className={`flex-1 rounded-full py-2 text-[11px] font-bold transition ${
            mode === "break"
              ? "bg-[#399B9D] text-white shadow-sm"
              : "text-[#78949A]"
          }`}
        >
          Break
        </button>
      </div>

      <div className="my-6 text-center">
        <p className="text-[46px] font-bold leading-none tracking-wider text-[#31566A] tabular-nums">
          {minutes}:{seconds}
        </p>

        <p className="mt-3 text-xs font-medium text-[#78949A]">
          {remaining === 0
            ? "Session complete! ✨"
            : isRunning
              ? "Stay focused. You've got this!"
              : mode === "focus"
                ? "Ready for a focused session?"
                : "Take a moment to recharge."}
        </p>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white">
        <div
          className="h-full rounded-full bg-[#65BDB5] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <button
          onClick={() => setIsRunning(!isRunning)}
          disabled={remaining === 0}
          className="w-full rounded-xl bg-[#399B9D] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#31898B] disabled:opacity-50"
        >
          {isRunning ? "Pause Timer" : "Start Focus"}
        </button>

        <button
          onClick={resetTimer}
          className="w-full rounded-xl border border-[#D7EBE7] bg-white py-2.5 text-xs font-semibold text-[#78949A] transition hover:bg-[#F7FCFA]"
        >
          ↻ Reset Timer
        </button>
      </div>

      <p className="mt-5 text-center text-[10px] font-medium text-[#83A5A1]">
        Small steps lead to big achievements ✨
      </p>
    </div>
  );
}
