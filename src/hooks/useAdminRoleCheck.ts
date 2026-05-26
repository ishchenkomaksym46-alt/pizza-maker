import {api} from "@/config/api";

export const useAdminRoleCheck = async () => {
    try {
        const token = localStorage.getItem("accessToken");

        const res = await api.get('/admin-login/check-token', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });

        if(res.data.success) {
            return { success: true };
        } else {
            return { success: false, message: res.data.message };
        }
    } catch (e: any) {
        return { success: false, message: e.message };
    }
}
useAdminRoleCheck();