'use client'

import { useForm } from "react-hook-form";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import {api} from "@/config/api";
import {useState} from "react";
import {useRouter} from "next/navigation";

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, 'Password must be atleast 6 characters long'),
    name: z.string()
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function TestPageItem() {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const { register, handleSubmit, formState: { errors, isSubmitting}} = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),

        defaultValues: {
            email: '',
            password: '',
            name: ''
        }
    });

    const onSubmit = async (data: LoginFormData) => {
        console.log(data);

        if (data.email === '' || data.password === '') {
            setLoading(false);
            return setError("Email and password are required.");
        }

        try {
            const res = await api.post("/auth/signup", {
                email: data.email,
                password: data.password,
                name: data.name || "User",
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

    return(
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input {...register("email")} type="email" id="email" />
                    {errors.email && <p>{errors.email.message}</p>}
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input {...register("password")} type="password" id="password" />
                    {errors.password && <p>{errors.password.message}</p>}
                </div>
                <div>
                    <label htmlFor="name">Name(optional)</label>
                    <input {...register("name")} type="text" id="name" />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? "Signing up..." : "Sign up"}
                </button>
            </form>
            <p>{error}</p>
        </div>
    )
}