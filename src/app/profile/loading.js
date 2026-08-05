import { Card, CardContent } from "@/src/components/ui/card";
import { Skeleton } from "@/src/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Profile
          </h1>
          <span className="text-sm text-muted-foreground">← Back</span>
        </div>

        <Card className="w-full">
          <CardContent className="flex flex-col items-center gap-4 py-4">
            <Skeleton className="size-20 rounded-full" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-9 w-32" />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
