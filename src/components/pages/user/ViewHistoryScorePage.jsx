import Link from "next/link";

function formatDate(isoString) {
  return new Date(isoString).toLocaleString();
}

export default function ViewHistoryScorePage({ scores }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            Score History
          </h1>
          <Link href="/" className="text-sm font-medium underline">
            ← Back
          </Link>
        </div>

        <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-900">
          {scores.length === 0 ? (
            <p className="p-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No games played yet.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-neutral-500 dark:text-neutral-400">
                  <th className="px-3 py-2 font-medium">Date</th>
                  <th className="px-3 py-2 font-medium">WPM</th>
                  <th className="px-3 py-2 font-medium">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score) => (
                  <tr
                    key={score.id}
                    className="border-t border-neutral-100 text-neutral-800 dark:border-neutral-800 dark:text-neutral-100"
                  >
                    <td className="px-3 py-2">{formatDate(score.created_at)}</td>
                    <td className="px-3 py-2">{score.wpm}</td>
                    <td className="px-3 py-2">{score.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
