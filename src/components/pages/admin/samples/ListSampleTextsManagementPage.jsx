import Link from 'next/link'
import { createSampleText, deleteSampleText } from '@/src/routes/admin'

function formatDate(isoString) {
  return new Date(isoString).toLocaleString()
}

function truncateContent(content, maxLength = 80) {
  return content.length > maxLength ? content.slice(0, maxLength) + '…' : content
}

const PAGE_SIZE = 25

export default function ListSampleTextsManagementPage({ texts, page, totalCount, error }) {
  const hasPrev = page > 1
  const hasNext = page * PAGE_SIZE < totalCount

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 p-6 dark:bg-black">
      <main className="flex w-full max-w-4xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            Sample Texts
          </h1>
          <Link href="/admin" className="text-sm font-medium underline">
            ← Back to Dashboard
          </Link>
        </div>

        {error ? (
          <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            {error}
          </div>
        ) : null}

        <div className="w-full rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-neutral-900">
          <div className="mb-6">
            <h2 className="mb-3 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Add New Sample Text
            </h2>
            <form action={createSampleText} className="flex flex-col gap-3">
              <textarea
                name="content"
                required
                placeholder="Enter sample text here..."
                className="min-h-24 rounded-lg border border-neutral-300 p-3 text-sm outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-400"
              />
              <button
                type="submit"
                className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
              >
                Add
              </button>
            </form>
          </div>

          <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Existing Texts
            </h2>
            {texts.length === 0 ? (
              <p className="p-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
                No sample texts yet.
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-neutral-500 dark:text-neutral-400">
                    <th className="px-3 py-2 font-medium">Content</th>
                    <th className="px-3 py-2 font-medium">Created</th>
                    <th className="px-3 py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {texts.map((text) => (
                    <tr
                      key={text.id}
                      className="border-t border-neutral-100 text-neutral-800 dark:border-neutral-800 dark:text-neutral-100"
                    >
                      <td className="max-w-xl px-3 py-2 break-words">
                        {truncateContent(text.content)}
                      </td>
                      <td className="px-3 py-2 text-xs text-neutral-500 dark:text-neutral-400">
                        {formatDate(text.created_at)}
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex gap-2">
                          <Link
                            href={`/admin/sample-texts/${text.id}/edit`}
                            className="text-sm font-medium text-blue-600 underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            Edit
                          </Link>
                          <form action={deleteSampleText} className="inline">
                            <input type="hidden" name="id" value={text.id} />
                            <button
                              type="submit"
                              className="text-sm font-medium text-red-600 underline hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            >
                              Delete
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {totalCount > PAGE_SIZE && (
          <div className="flex w-full items-center justify-between text-sm">
            {hasPrev ? (
              <Link href={`/admin/sample-texts?page=${page - 1}`} className="font-medium underline">
                ← Prev
              </Link>
            ) : (
              <span />
            )}
            <span className="text-neutral-500 dark:text-neutral-400">Page {page}</span>
            {hasNext ? (
              <Link href={`/admin/sample-texts?page=${page + 1}`} className="font-medium underline">
                Next →
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}
      </main>
    </div>
  )
}
