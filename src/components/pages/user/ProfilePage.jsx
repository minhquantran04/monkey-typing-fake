"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

export default function ProfilePage({ user, profile }) {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const initial = (profile?.user_name || user.email || "?").charAt(0).toUpperCase();

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      const response = await fetch("/api/avatar", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error ?? "Failed to upload avatar");
        return;
      }

      setAvatarUrl(result.data.avatar_url);
      router.refresh();
    } catch {
      setError("Failed to upload avatar");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <main className="flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Profile
          </h1>
          <Link
            href="/"
            className="rounded text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            ← Back
          </Link>
        </div>

        <Card className="w-full">
          <CardContent className="flex flex-col items-center gap-4 py-4">
            <Avatar size="lg" className="size-20">
              <AvatarImage src={avatarUrl} alt={profile?.user_name ?? user.email} />
              <AvatarFallback className="text-2xl">{initial}</AvatarFallback>
            </Avatar>

            <div className="text-center">
              <p className="font-medium text-foreground">
                {profile?.user_name ?? user.email}
              </p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleFileChange}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? "Uploading..." : "Change avatar"}
            </Button>

            {error && <p className="text-sm text-destructive">{error}</p>}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
