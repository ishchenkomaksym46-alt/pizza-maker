'use client'

import React, { useState } from "react";
import { api } from "@/config/api";
import { useRouter } from "next/navigation";

export default function SignupForm() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!email || !password) {
            setLoading(false);
            return setError("Email and password are required.");
        }

        try {
            const res = await api.post("/auth/signup", {
                email,
                password,
                name: name || "User",
            });

            if (res.data.success && res.data.data?.accessToken) {
                localStorage.setItem('accessToken', res.data.data.accessToken);
                router.push("/");
            } else {
                setError(res.data.message || "Sign up failed.");
            }
        } catch (e: any) {
            const errorMessage = e?.response?.data?.message || e?.message || "An error occurred while signing up.";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="space-y-3" onSubmit={handleSubmit}>
            <div>
                <input
                    placeholder="Email"
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div>
                <input
                    placeholder="Password"
                    type="password"
                    id="password"
                    name="password"
                    required
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <div>
                <input
                    placeholder="Your name (optional)"
                    type="text"
                    id="name"
                    name="name"
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
                {loading ? "Signing up..." : "Sign Up"}
            </button>
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </form>
    );
}