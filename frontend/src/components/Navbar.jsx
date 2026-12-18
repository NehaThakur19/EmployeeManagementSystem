import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();


    // const handleLogout = () => {
    //     localStorage.removeItem("token");
    //     navigate("/login");
    // };

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            fetch("http://localhost:5000/api/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                //convert res to json
                .then((response) => response.json())
                .then((data) => { //  backend receive the data
                    console.log("Logged in user:", data);
                    setUser(data);
                })
                //if the request fails,this runs
                .catch((error) => {
                    console.log("Error fetching user:", error);
                });
        }
    }, []);

    return (
        <nav className="navbar">

            <div className="navbar-logo">
                <Link to="/">
                    <img src="/logo.png" alt="Logo" />
                </Link>
            </div>

            <div className="navbar-links">
                <Link to="/">Employees</Link>
                <Link to="/departments">Departments</Link>
            </div>

            <div className="navbar-profile">

                <div
                    className="profile"
                    onClick={() => navigate(`/employee/${user?.employeeId}`)}
                >
                    <img
                        src={
                            user?.profilePhoto
                                ? `http://localhost:5000${user.profilePhoto}`
                                : "/default-profile.png"
                        }
                        alt="Profile"
                    />
                    <span>{user?.name || "Profile"}</span>
                </div>

                <button
                    className="logout-btn"
                    onClick={() => navigate("/logout")}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
};

export default Navbar;