import type { Metadata } from 'next';
import SignupForm from "@/app/(public)/(authorization)/signup/SignupForm";

export const metadata: Metadata = {
    title: 'Sign up',
}

export default function SignupPage() {
    return(
        <div>
            <h1>Sign Up</h1>
            <SignupForm />
        </div>
    )
}