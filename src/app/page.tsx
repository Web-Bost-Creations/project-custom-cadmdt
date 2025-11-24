"use client";

import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Profile from "@/components/Profile";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="w-full max-w-md">
        <SignedIn>
          <Profile />
        </SignedIn>
        <SignedOut>
          <div className="space-y-4 text-center">
            <p className="text-sm text-muted-foreground">
              Sign in to view your profile
            </p>
            <SignInButton mode="modal" >
              <button className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90">
                Sign In
              </button>
            </SignInButton>
          </div>
        </SignedOut>
      </div>
    </main>
  );
}

