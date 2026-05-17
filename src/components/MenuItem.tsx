'use client'

import Link from "next/link";
import {PAGES} from "@/config/config";
import {usePathname} from "next/navigation";

export default function MenuItem() {
    const pathname = usePathname();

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
        </div>
    )
}