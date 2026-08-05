import { Card, CardContent } from "@/src/components/ui/card";
import { Skeleton } from "@/src/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-4xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Sample Texts
          </h1>
          <span className="text-sm text-muted-foreground">← Back to Dashboard</span>
        </div>

        <Card className="w-full">
          <CardContent>
            <div className="mb-6">
              <h2 className="mb-3 text-lg font-semibold text-foreground">
                Add New Sample Text
              </h2>
              <div className="flex flex-col gap-3">
                <Skeleton className="h-24 w-full rounded-md" />
                <Skeleton className="h-9 w-20" />
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                Existing Texts
              </h2>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Content</th>
                    <th className="px-3 py-2 font-medium">Created</th>
                    <th className="px-3 py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="max-w-xl px-3 py-2">
                        <Skeleton className="h-4 w-full" />
                      </td>
                      <td className="px-3 py-2">
                        <Skeleton className="h-4 w-24" />
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-3">
                          <Skeleton className="h-4 w-8" />
                          <Skeleton className="h-4 w-10" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="flex w-full items-center justify-between text-sm">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
      </main>
    </div>
  );
}
