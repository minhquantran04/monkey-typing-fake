import Link from 'next/link'
import { createSampleText, deleteSampleText } from '@/src/routes/admin'
import { Button } from '@/src/components/ui/button'
import { Textarea } from '@/src/components/ui/textarea'
import { Card, CardContent } from '@/src/components/ui/card'

function formatDate(isoString) {
  return new Date(isoString).toLocaleString()
}

function truncateContent(content, maxLength = 80) {
  return content.length > maxLength ? content.slice(0, maxLength) + '…' : content
}

const PAGE_SIZE = 25

const navLinkClass =
  'rounded font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

export default function ListSampleTextsManagementPage({ texts, page, totalCount, error }) {
  const hasPrev = page > 1
  const hasNext = page * PAGE_SIZE < totalCount

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-4xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Sample Texts
          </h1>
          <Link href="/admin" className={`text-sm ${navLinkClass}`}>
            ← Back to Dashboard
          </Link>
        </div>

        {error ? (
          <Card className="w-full border-destructive/30 bg-destructive/10">
            <CardContent className="text-sm text-destructive">{error}</CardContent>
          </Card>
        ) : null}

        <Card className="w-full">
          <CardContent>
            <div className="mb-6">
              <h2 className="mb-3 text-lg font-semibold text-foreground">
                Add New Sample Text
              </h2>
              <form action={createSampleText} className="flex flex-col gap-3">
                <Textarea
                  name="content"
                  required
                  placeholder="Enter sample text here..."
                  className="min-h-24 text-sm"
                />
                <Button type="submit" className="self-start">
                  Add
                </Button>
              </form>
            </div>

            <div className="border-t border-border pt-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                Existing Texts
              </h2>
              {texts.length === 0 ? (
                <p className="p-4 text-center text-sm text-muted-foreground">
                  No sample texts yet.
                </p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="px-3 py-2 font-medium">Content</th>
                      <th className="px-3 py-2 font-medium">Created</th>
                      <th className="px-3 py-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {texts.map((text) => (
                      <tr
                        key={text.id}
                        className="border-t border-border text-foreground transition hover:bg-muted/50"
                      >
                        <td className="max-w-xl px-3 py-2 break-words">
                          {truncateContent(text.content)}
                        </td>
                        <td className="px-3 py-2 text-xs text-muted-foreground">
                          {formatDate(text.created_at)}
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/admin/sample-texts/${text.id}/edit`}
                              className={navLinkClass}
                            >
                              Edit
                            </Link>
                            <form action={deleteSampleText} className="inline">
                              <input type="hidden" name="id" value={text.id} />
                              <Button
                                type="submit"
                                variant="link"
                                className="h-auto p-0 font-medium text-destructive hover:text-destructive/80"
                              >
                                Delete
                              </Button>
                            </form>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </CardContent>
        </Card>

        {totalCount > PAGE_SIZE && (
          <div className="flex w-full items-center justify-between text-sm">
            {hasPrev ? (
              <Link href={`/admin/sample-texts?page=${page - 1}`} className={navLinkClass}>
                ← Prev
              </Link>
            ) : (
              <span />
            )}
            <span className="text-muted-foreground">Page {page}</span>
            {hasNext ? (
              <Link href={`/admin/sample-texts?page=${page + 1}`} className={navLinkClass}>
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
