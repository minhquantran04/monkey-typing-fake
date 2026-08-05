import Link from 'next/link'
import { Card, CardContent } from '@/src/components/ui/card'

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Admin Dashboard
          </h1>
          <Link
            href="/"
            className="rounded text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            ← Back
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/admin/scores"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Card className="transition hover:shadow-md">
              <CardContent>
                <h2 className="text-xl font-semibold text-foreground">
                  📊 View All Scores
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Browse and manage all user typing scores
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link
            href="/admin/sample-texts"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Card className="transition hover:shadow-md">
              <CardContent>
                <h2 className="text-xl font-semibold text-foreground">
                  📝 Manage Sample Texts
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Create, edit, and delete sample texts for the game
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
