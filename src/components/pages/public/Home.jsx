import Link from "next/link";
import TypingGame from "@/src/components/game/TypingGame";
import { signOut } from "@/src/routes/auth";

export default function Home({ user, initialSampleText, initialSampleTextError, isAdmin }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full flex-col items-center gap-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Typing Speed Game
        </h1>

        {user ? (
          <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
            <span>{user.email}</span>
            <Link href="/history" className="font-medium underline">
              History
            </Link>
            {isAdmin && (
              <Link href="/admin" className="font-medium underline">
                View All Score
              </Link>
            )}
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-lg border border-neutral-300 px-3 py-1.5 font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Logout
              </button>
            </form>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm">
            <Link href="/login" className="font-medium underline">
              Login
            </Link>
            <Link href="/signup" className="font-medium underline">
              Sign up
            </Link>
          </div>
        )}

        {user && !isAdmin ? (
          <TypingGame
            initialSampleText={initialSampleText}
            initialSampleTextError={initialSampleTextError}
          />
        ) : !user ? (
          <div className="w-full max-w-2xl rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center text-neutral-500 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
            <p>Login to play the typing game.</p>
          </div>
        ) : null}
      </main>
    </div>
  );
}
