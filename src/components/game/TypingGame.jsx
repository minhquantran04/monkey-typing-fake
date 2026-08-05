"use client";

import { useEffect, useRef, useState } from "react";
import { getRandomSampleText, submitScore } from "@/src/routes/game";
import { calculateAccuracy, calculateWpm } from "@/src/utils/scoring";
import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent } from "@/src/components/ui/card";
import { Skeleton } from "@/src/components/ui/skeleton";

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
    <Card className="w-full max-w-2xl">
      <CardContent>
        {fetchError ? (
          <div className="rounded-lg bg-destructive/10 p-4 text-center text-sm text-destructive">
            {fetchError}
          </div>
        ) : loading ? (
          <div>
            <Skeleton className="mb-2 h-3 w-24" />
            <div className="rounded-lg bg-muted p-4">
              <Skeleton className="mb-2 h-5 w-full bg-foreground/10" />
              <Skeleton className="mb-2 h-5 w-11/12 bg-foreground/10" />
              <Skeleton className="h-5 w-3/4 bg-foreground/10" />
            </div>
          </div>
        ) : (
          <div>
            <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Sample text
            </p>
            <p
              className="rounded-lg bg-muted p-4 text-lg leading-relaxed text-foreground select-none"
              onContextMenu={handleContextMenu}
              onCopy={handleCopy}
            >
              {sampleText}
            </p>
          </div>
        )}

        <Label
          htmlFor="typing-input"
          className="mt-4 mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase"
        >
          Your input
        </Label>
        <Textarea
          id="typing-input"
          value={userInput}
          onChange={handleInputChange}
          onPaste={handlePaste}
          onCopy={handleCopy}
          onCut={handleCut}
          onContextMenu={handleContextMenu}
          placeholder={isRunning ? "Start typing here..." : "Press Start to play"}
          disabled={!isRunning}
          rows={4}
          className="resize-none text-base"
        />

        <div className="mt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-foreground transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-sm font-medium text-muted-foreground">
            Time left: {timeLeft}s
          </div>
        </div>

        {result ? (
          <div className="mt-4 rounded-lg bg-muted p-4 text-sm text-foreground">
            <p>
              WPM: <span className="font-semibold">{result.wpm}</span>
            </p>
            <p>
              Accuracy: <span className="font-semibold">{result.accuracy}%</span>
            </p>
            {saveError ? (
              <p className="mt-1 text-destructive">
                Couldn&apos;t save score: {saveError}
              </p>
            ) : (
              <p className="mt-1 text-muted-foreground">Score saved.</p>
            )}
          </div>
        ) : null}

        <div className="mt-6 flex gap-3">
          <Button type="button" onClick={handleStart} disabled={loading || isRunning}>
            Start
          </Button>
          <Button type="button" variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
