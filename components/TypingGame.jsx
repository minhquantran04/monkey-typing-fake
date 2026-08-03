"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const TOTAL_TIME = 60;

export default function TypingGame() {
  const [sampleText, setSampleText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.from("scores").select("*");
      console.log("data:", data, "error:", error);
    }
    testConnection();
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setIsRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  function handleStart() {
    setUserInput("");
    setTimeLeft(TOTAL_TIME);
    setIsRunning(true);
  }

  function handleReset() {
    setIsRunning(false);
    setUserInput("");
    setTimeLeft(TOTAL_TIME);
  }

  const progress = (timeLeft / TOTAL_TIME) * 100;

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900">
      {sampleText ? (
        <p className="rounded-lg bg-neutral-100 p-4 text-lg leading-relaxed text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
          {sampleText}
        </p>
      ) : (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
          Đoạn văn bản mẫu sẽ được tải từ Supabase
        </div>
      )}

      <textarea
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder={
          sampleText ? "Start typing here..." : "Chờ dữ liệu từ Supabase..."
        }
        disabled={!sampleText}
        rows={4}
        className="mt-4 w-full resize-none rounded-lg border border-neutral-300 p-3 text-base outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400 dark:disabled:bg-neutral-800/50"
      />

      <div className="mt-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
          <div
            className="h-full rounded-full bg-neutral-800 transition-all duration-1000 ease-linear dark:bg-neutral-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          Time left: {timeLeft}s
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleStart}
          disabled={!sampleText || isRunning}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:disabled:bg-neutral-700 dark:disabled:text-neutral-400"
        >
          Bắt đầu
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Làm lại
        </button>
      </div>
    </div>
  );
}
