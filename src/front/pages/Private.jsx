import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        fetch(`${import.meta.env.VITE_BACKEND_URL}/api/private`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((resp) => {
                if (!resp.ok) {
                    sessionStorage.removeItem("token");
                    navigate("/login");
                    return null;
                }
                return resp.json();
            })
            .then((data) => {
                if (data) setUserData(data.user);
            })
            .catch(() => navigate("/login"));
    }, []);

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 text-center">
                    <h1>Private Area</h1>
                    {userData ? (
                        <>
                            <p className="lead">
                                Welcome, <strong>{userData.email}</strong>
                            </p>
                            <p>You are authenticated. This content is only visible to logged-in users.</p>
                        </>
                    ) : (
                        <p>Validating session...</p>
                    )}
                </div>
            </div>
        </div>
    );
};
