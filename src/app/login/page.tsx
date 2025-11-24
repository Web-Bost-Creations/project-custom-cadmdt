"use client";

import { RedirectToSignIn, SignedIn, SignedOut} from "@clerk/nextjs";
export default function Login() {
    return (
        <div>
            <SignedOut>
                <RedirectToSignIn redirectUrl="/profile" />
            </SignedOut>
            <SignedIn>
                <RedirectToSignIn redirectUrl="/profile" />
            </SignedIn>
        </div>
    )
}