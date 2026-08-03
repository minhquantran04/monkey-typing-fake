"use client";

import { useState } from "react";

const SAMPLE_TEXT =
  "The quick brown fox jumps over the lazy dog while typing speed increases.";

export default function TypingGame() {
  const [sampleText] = useState(SAMPLE_TEXT);
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900">
      <p className="rounded-lg bg-neutral-100 p-4 text-lg leading-relaxed text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
        {sampleText}
      </p>

      <textarea
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Start typing here..."
        rows={4}
        className="mt-4 w-full resize-none rounded-lg border border-neutral-300 p-3 text-base outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
      />

      <div className="mt-4 flex items-center justify-between text-sm font-medium text-neutral-600 dark:text-neutral-300">
        <span>Time left: {timeLeft}s</span>
        <span
          className={
            isRunning
              ? "rounded-full bg-green-100 px-3 py-1 text-green-700 dark:bg-green-900/40 dark:text-green-300"
              : "rounded-full bg-neutral-200 px-3 py-1 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300"
          }
        >
          {isRunning ? "Running" : "Idle"}
        </span>
      </div>
    </div>
  );
}
