"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/learn");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#58CC02] border-t-transparent" />
      </div>
    );
  }

  if (status === "authenticated") {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 md:px-12">
        <h1 className="text-2xl font-bold text-[#58CC02]">LinguaLeap</h1>
        <Link href="/login">
          <Button variant="ghost" className="text-sm font-semibold">
            Sign In
          </Button>
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="max-w-2xl space-y-6">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-[#58CC02] to-[#89E219] bg-clip-text text-transparent">
              Learn English
            </span>
            <br />
            <span className="text-foreground">the Fun Way</span>
          </h2>
          <p className="mx-auto max-w-md text-lg text-muted-foreground">
            Master English through gamified lessons, earn XP, climb the
            leaderboard, and build a daily streak. Learning has never been this
            exciting!
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button
                className="h-12 rounded-xl bg-[#58CC02] px-8 text-base font-bold text-white hover:bg-[#4CAF00]"
              >
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="h-12 rounded-xl border-2 border-[#58CC02] px-8 text-base font-bold text-[#58CC02] hover:bg-[#58CC02]/10"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-16 grid grid-cols-3 gap-8 text-center opacity-60">
          <div>
            <div className="text-3xl font-bold text-[#58CC02]">100+</div>
            <div className="text-sm text-muted-foreground">Lessons</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58CC02]">XP</div>
            <div className="text-sm text-muted-foreground">Points System</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58CC02]">24/7</div>
            <div className="text-sm text-muted-foreground">Learn Anytime</div>
          </div>
        </div>
      </main>
    </div>
  );
}
