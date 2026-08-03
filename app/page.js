import TypingGame from "../components/TypingGame";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full flex-col items-center gap-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Typing Speed Game
        </h1>
        <TypingGame />
      </main>
    </div>
  );
}
