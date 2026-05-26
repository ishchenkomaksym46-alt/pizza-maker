'use client'

import React, {useState} from "react";
import {api} from "@/config/api";
import {useRouter} from "next/navigation";

export default function PasswordForm() {
    const [password, setPassword] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await api.post('/admin-login/login', {}, {
                params: { password }
            });

            if(res.data.success) {
                localStorage.setItem("accessToken", res.data.accessToken);
                router.push('/console');
            } else {
                console.log(res.data);
                setError(res.data.message);
            }
        } catch (e) {
            console.error(e);
            setError('An error occurred while submitting the form. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="password">Password:</label>
            <input
                type="password"
                id="password"
                name="password"
                value={password || ''}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button className="btn btn-primary cursor-pointer" type="submit">Submit</button>
            {error && <p className="text-danger">{error}</p>}
            {loading && <p className="text-shadow-amber-400">Loading...</p>}
        </form>
    )
}