'use client';

import {ReactNode, useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {useAdminRoleCheck} from "@/hooks/useAdminRoleCheck";

export default function AdminGuard({ children }: { children: ReactNode }) {
    const router = useRouter();
    const [isAllowed, setIsAllowed] = useState<boolean>(false);

    useEffect(() => {
        const checkAdmin = async () => {
            const res = await useAdminRoleCheck();
            if(!res.success) {
                router.push("/password");
                return
            }

            setIsAllowed(true);
        }

        checkAdmin();
    }, [router]);

    if(!isAllowed) {
        return null;
    }

    return <>{children}</>;
}