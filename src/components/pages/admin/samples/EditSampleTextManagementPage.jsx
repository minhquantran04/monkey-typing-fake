import Link from 'next/link'
import { updateSampleText } from '@/src/routes/admin'

export default function EditSampleTextManagementPage({ id, content, error }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            Edit Sample Text
          </h1>
          <Link href="/admin/sample-texts" className="text-sm font-medium underline">
            ← Back
          </Link>
        </div>

        <div className="w-full rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-neutral-900">
          {error ? (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          ) : null}

          <form action={updateSampleText} className="flex flex-col gap-4">
            <input type="hidden" name="id" value={id} />

            <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
              Content
              <textarea
                name="content"
                defaultValue={content}
                required
                className="min-h-48 rounded-lg border border-neutral-300 p-3 outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
              />
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
              >
                Save
              </button>
              <Link
                href="/admin/sample-texts"
                className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
