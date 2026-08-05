import Link from "next/link";
import { Card, CardContent } from "@/src/components/ui/card";

function formatDate(isoString) {
  return new Date(isoString).toLocaleString();
}

export default function ViewHistoryScorePage({ scores }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Score History
          </h1>
          <Link
            href="/"
            className="rounded text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            ← Back
          </Link>
        </div>

        <Card className="w-full">
          <CardContent>
            {scores.length === 0 ? (
              <p className="p-4 text-center text-sm text-muted-foreground">
                No games played yet.
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Date</th>
                    <th className="px-3 py-2 font-medium">WPM</th>
                    <th className="px-3 py-2 font-medium">Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map((score) => (
                    <tr
                      key={score.id}
                      className="border-t border-border text-foreground transition hover:bg-muted/50"
                    >
                      <td className="px-3 py-2">{formatDate(score.created_at)}</td>
                      <td className="px-3 py-2">{score.wpm}</td>
                      <td className="px-3 py-2">{score.accuracy}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
