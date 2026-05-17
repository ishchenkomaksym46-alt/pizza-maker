import Image from "next/image";
import MenuItem from "@/components/MenuItem";

export default function Header() {
    return (
        <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-smoke-white">
            <Image src="/pizza-logo.png" alt="Logo" width={70} height={70} priority/>

            <MenuItem />
        </header>
    )
}