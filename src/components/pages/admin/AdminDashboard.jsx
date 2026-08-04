import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
            Admin Dashboard
          </h1>
          <Link href="/" className="text-sm font-medium underline">
            ← Back
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/admin/scores"
            className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-neutral-900 dark:hover:bg-neutral-800"
          >
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              📊 View All Scores
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Browse and manage all user typing scores
            </p>
          </Link>

          <Link
            href="/admin/sample-texts"
            className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-neutral-900 dark:hover:bg-neutral-800"
          >
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              📝 Manage Sample Texts
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Create, edit, and delete sample texts for the game
            </p>
          </Link>
        </div>
      </main>
    </div>
  )
}
