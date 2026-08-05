import Link from "next/link";
import TypingGame from "@/src/components/game/TypingGame";
import { signOut } from "@/src/routes/auth";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

const navLinkClass =
  "rounded font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export default function Home({ user, initialSampleText, initialSampleTextError, isAdmin }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full flex-col items-center gap-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Typing Speed Game
        </h1>

        {user ? (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>{user.email}</span>
            <Link href="/history" className={navLinkClass}>
              History
            </Link>
            <Link href="/profile" className={navLinkClass}>
              Profile
            </Link>
            {isAdmin && (
              <Link href="/admin" className={navLinkClass}>
                View All Score
              </Link>
            )}
            <form action={signOut}>
              <Button type="submit" variant="outline" size="sm">
                Logout
              </Button>
            </form>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm">
            <Link href="/login" className={navLinkClass}>
              Login
            </Link>
            <Link href="/signup" className={navLinkClass}>
              Sign up
            </Link>
          </div>
        )}

        {user && !isAdmin ? (
          <TypingGame
            initialSampleText={initialSampleText}
            initialSampleTextError={initialSampleTextError}
          />
        ) : !user ? (
          <Card className="w-full max-w-2xl border-dashed">
            <CardContent className="text-center text-muted-foreground">
              <p>Login to play the typing game.</p>
            </CardContent>
          </Card>
        ) : null}
      </main>
    </div>
  );
}
