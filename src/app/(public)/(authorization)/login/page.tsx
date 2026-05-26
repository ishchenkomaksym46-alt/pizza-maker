import type { Metadata } from 'next';
import LoginForm from "@/app/(public)/(authorization)/login/LoginForm";
import {Suspense} from "react";

export const metadata: Metadata = {
    title: "Log In",
}

export default function LoginPage() {
    return (
        <div>
            <h1>Login</h1>
            <Suspense>
                <LoginForm />
            </Suspense>
        </div>
    );
}