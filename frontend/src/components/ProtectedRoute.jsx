import { Navigate, Outlet } from "react-router-dom";

const ADMIN_PANEL_PATH = "/admin-portal-7x9k";

function ProtectedRoute() {
    const token = localStorage.getItem("adminToken");
    const userData = localStorage.getItem("adminUser");

    let user = null;

    try {
        user = userData ? JSON.parse(userData) : null;
    } catch {
        user = null;
    }

    // Admin token + admin role dono required hain
    if (!token || user?.role !== "admin") {
        return (
            <Navigate
                to={`${ADMIN_PANEL_PATH}/login`}
                replace
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;