import PasswordForm from "@/app/(admin)/password/PasswordForm";
import {Metadata} from "next";

const metaData: Metadata = {
    title: 'Admin Password'
}

export default function PasswordPage() {
    return(
        <div>
            <div id="admin-login-header" className="mb-4">
                <h1 className="text-2xl font-bold">Admin Login</h1>
                <p className="text-muted">Please enter the admin password to access the admin panel.</p>
            </div>
            <PasswordForm />
        </div>
    )
}