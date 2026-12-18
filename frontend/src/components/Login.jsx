import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    let [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email,
                password: password,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);

                if (data.token) {
                    localStorage.setItem("token", data.token);
                    navigate("/");
                } else {
                    alert(data.message);
                }
            })
            .catch((error) => {
                console.log(error);
            });
    };

    return (
        <div className="auth-container">
            <h2> Login </h2>

            <form onSubmit={handleLogin}>
                <div>
                    <label> Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label> Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;