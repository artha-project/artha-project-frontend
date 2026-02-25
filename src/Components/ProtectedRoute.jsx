import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getProfile } from "../apis/authApi";

function ProtectedRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                await getProfile();
                setIsValid(true);
            } catch {
                localStorage.removeItem("token");
                localStorage.removeItem("loggedUser");
                setIsValid(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) return <div>Loading...</div>;

    if (!isValid) return <Navigate to="/login" />;

    return children;
}

export default ProtectedRoute;