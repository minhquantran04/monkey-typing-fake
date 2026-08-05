import Link from 'next/link'
import { updateSampleText } from '@/src/routes/admin'
import { Button } from '@/src/components/ui/button'
import { Label } from '@/src/components/ui/label'
import { Textarea } from '@/src/components/ui/textarea'
import { Card, CardContent } from '@/src/components/ui/card'

export default function EditSampleTextManagementPage({ id, content, error }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Edit Sample Text
          </h1>
          <Link
            href="/admin/sample-texts"
            className="rounded text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            ← Back
          </Link>
        </div>

        <Card className="w-full">
          <CardContent>
            {error ? (
              <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            ) : null}

            <form action={updateSampleText} className="flex flex-col gap-4">
              <input type="hidden" name="id" value={id} />

              <div className="flex flex-col gap-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  name="content"
                  defaultValue={content}
                  required
                  className="min-h-48"
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit">Save</Button>
                <Button asChild variant="outline">
                  <Link href="/admin/sample-texts">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
