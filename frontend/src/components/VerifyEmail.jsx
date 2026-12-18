import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

function VerifyEmail() {
    const { token } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState("Verifying your email...");
    const hasVerified = useRef(false);

    useEffect(() => {
        if (hasVerified.current) return;

        hasVerified.current = true;
        fetch(`http://localhost:5000/api/auth/verify-email/${token}`)
            .then((response) => response.json())
            .then((data) => {
                setMessage(data.message);

                if (data.message === "Email verified successfully") {
                    setTimeout(() => {
                        navigate("/login");
                    }, 2000);
                }
            })
            .catch(() => {
                setMessage("Email verification failed");
            });
    }, [token, navigate]);

    return (
        <div className="auth-container">
            <h2>{message}</h2>
        </div>
    );
}

export default VerifyEmail;