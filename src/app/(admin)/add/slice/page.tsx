import type {Metadata} from "next";
import AddSliceForm from "@/app/(admin)/add/slice/addSliceForm";
import Link from "next/link";

export const metadata: Metadata = {
    title: 'Add Slice'
}

export default function AddSlice() {
    return(
        <div>
            <Link href="/console">Back to Admin</Link>
            <h1>Add New Slice</h1>

            <AddSliceForm />
        </div>
    )
}