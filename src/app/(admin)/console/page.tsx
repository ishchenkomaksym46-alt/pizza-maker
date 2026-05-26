import type {Metadata} from "next";
import AdminGuard from "@/guards/adminGuard";
import AddSliceForm from "@/app/(admin)/add/slice/addSliceForm";
import Link from "next/link";

export const metadata: Metadata = {
    title: 'Admin Console'
}

export default function AdminConsole() {
    return (
        <div>
            <AdminGuard>
                <h1>Admin Console</h1>

                <Link href="/add/slice">Add Slice</Link>
            </AdminGuard>
        </div>
    )
}