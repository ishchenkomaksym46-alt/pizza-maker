import TestPageItem from "@/app/(public)/(authorization)/signup/test/TestPage";
import {Suspense} from "react";

export default function TestPage() {
    return(
        <Suspense>
            <TestPageItem />
        </Suspense>
    )
}