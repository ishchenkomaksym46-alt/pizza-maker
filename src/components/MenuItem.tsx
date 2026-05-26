'use client'

import Link from "next/link";
import {PAGES} from "@/config/config";
import {usePathname} from "next/navigation";
import {useState, useEffect} from "react";
import useAdminAuth from "@/hooks/useAdminAuth";

export default function MenuItem() {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const { user } = useAdminAuth();

    // Avoid setting state during render — use effect to derive isLoggedIn from user
    useEffect(() => {
        setIsLoggedIn(!!user);
    }, [user]);

    return (
        <div>
            <Link href={PAGES.HOME} className={pathname === PAGES.HOME ? "font-bold" : ""}>
                Home
            </Link>

            <Link href={PAGES.SLICES} className={pathname === PAGES.SLICES ? "font-bold" : ""}>
                Slices
            </Link>

            <Link href={PAGES.ABOUT_US} className={pathname === PAGES.ABOUT_US ? "font-bold" : ""}>
                About Us
            </Link>

            {isLoggedIn && (
                <>
                    <Link href={PAGES.LOGIN} className={pathname === PAGES.LOGIN ? "font-bold" : ""}>
                        Login
                    </Link>

                    <Link href={PAGES.SIGNUP} className={pathname === PAGES.SIGNUP ? "font-bold" : ""}>
                        Signup
                    </Link>
                </>
            )}
        </div>
    )
}