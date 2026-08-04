import Link from "next/link";

function formatDate(isoString) {
  return new Date(isoString).toLocaleString();
}

const PAGE_SIZE = 25;

export default function ViewScoresManagementPage({ scores, page, totalCount, error }) {
  const hasPrev = page > 1;
  const hasNext = page * PAGE_SIZE < totalCount;

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            All Users — Score History
          </h1>
          <div className="flex gap-3">
            <Link href="/admin/sample-texts" className="text-sm font-medium underline">
              Manage Texts
            </Link>
            <Link href="/" className="text-sm font-medium underline">
              ← Back
            </Link>
          </div>
        </div>

        <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-900">
          {error ? (
            <p className="p-4 text-center text-sm text-red-500">{error}</p>
          ) : scores.length === 0 ? (
            <p className="p-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No scores recorded yet.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-neutral-500 dark:text-neutral-400">
                  <th className="px-3 py-2 font-medium">Date</th>
                  <th className="px-3 py-2 font-medium">User</th>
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
                    <td className="px-3 py-2">
                      {score.user_name ?? score.email ?? score.user_id}
                    </td>
                    <td className="px-3 py-2">{score.wpm}</td>
                    <td className="px-3 py-2">{score.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {totalCount > PAGE_SIZE && (
          <div className="flex w-full items-center justify-between text-sm">
            {hasPrev ? (
              <Link href={`/admin?page=${page - 1}`} className="font-medium underline">
                ← Prev
              </Link>
            ) : (
              <span />
            )}
            <span className="text-neutral-500 dark:text-neutral-400">Page {page}</span>
            {hasNext ? (
              <Link href={`/admin?page=${page + 1}`} className="font-medium underline">
                Next →
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
