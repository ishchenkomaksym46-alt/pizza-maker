import Slices from "@/app/(public)/(home)/Slices";

export default function Page() {
    return(
        <div>
            <h1>Pizza maker</h1>
            <div className="space-y-3 space-x-3">
                <Slices />
            </div>
        </div>
    )
}