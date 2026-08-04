"use client";

import { useEffect, useRef, useState } from "react";
import { getRandomSampleText, submitScore } from "@/src/routes/game";
import { calculateAccuracy, calculateWpm } from "@/src/utils/scoring";

const TOTAL_TIME = 60;

export default function TypingGame({
  initialSampleText = "",
  initialSampleTextError = "",
}) {
  const [sampleText, setSampleText] = useState(initialSampleText);
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(initialSampleTextError);
  const [result, setResult] = useState(null);
  const [saveError, setSaveError] = useState("");
  const userInputRef = useRef("");

  function handleInputChange(e) {
    const value = e.target.value;
    setUserInput(value);
    userInputRef.current = value;
  }

  function handlePaste(e) {
    e.preventDefault();
  }

  function handleCopy(e) {
    e.preventDefault();
  }

  function handleCut(e) {
    e.preventDefault();
  }

  function handleContextMenu(e) {
    e.preventDefault();
  }

  async function loadNewText() {
    setLoading(true);
    setFetchError("");

    const res = await getRandomSampleText();
    setLoading(false);

    if (res.error) {
      setFetchError(res.error);
      return;
    }
    setSampleText(res.data.content);
  }

  async function finishRound(finalInput, finalSampleText) {
    const wpm = calculateWpm(finalInput.length, TOTAL_TIME);
    const accuracy = calculateAccuracy(finalInput, finalSampleText);
    setResult({ wpm, accuracy });
    setSaveError("");

    const res = await submitScore({ wpm, accuracy });
    if (res.error) setSaveError(res.error);
  }

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || timeLeft > 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- timer reaching 0 must end the round synchronously
    setIsRunning(false);
    finishRound(userInputRef.current, sampleText);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, timeLeft]);

  async function handleStart() {
    setUserInput("");
    userInputRef.current = "";
    setResult(null);
    setSaveError("");
    await loadNewText();
    setTimeLeft(TOTAL_TIME);
    setIsRunning(true);
  }

  function handleReset() {
    setIsRunning(false);
    setUserInput("");
    userInputRef.current = "";
    setTimeLeft(TOTAL_TIME);
    setResult(null);
  }

  const progress = (timeLeft / TOTAL_TIME) * 100;

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900">
      {fetchError ? (
        <div className="rounded-lg bg-red-50 p-4 text-center text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {fetchError}
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
          Loading prompt...
        </div>
      ) : (
        <p
          className="rounded-lg bg-neutral-100 p-4 text-lg leading-relaxed text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100 select-none"
          onContextMenu={handleContextMenu}
          onCopy={handleCopy}
        >
          {sampleText}
        </p>
      )}

      <textarea
        value={userInput}
        onChange={handleInputChange}
        onPaste={handlePaste}
        onCopy={handleCopy}
        onCut={handleCut}
        onContextMenu={handleContextMenu}
        placeholder={isRunning ? "Start typing here..." : "Press Start to play"}
        disabled={!isRunning}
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

      {result ? (
        <div className="mt-4 rounded-lg bg-neutral-100 p-4 text-sm text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
          <p>
            WPM: <span className="font-semibold">{result.wpm}</span>
          </p>
          <p>
            Accuracy: <span className="font-semibold">{result.accuracy}%</span>
          </p>
          {saveError ? (
            <p className="mt-1 text-red-600 dark:text-red-400">
              Couldn&apos;t save score: {saveError}
            </p>
          ) : (
            <p className="mt-1 text-neutral-500 dark:text-neutral-400">
              Score saved.
            </p>
          )}
        </div>
      ) : null}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleStart}
          disabled={loading || isRunning}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:disabled:bg-neutral-700 dark:disabled:text-neutral-400"
        >
          Start
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
