import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <>

            <div className="delete-container">
                <div className="delete-box">
                    <h2>Are you sure you want to logout?</h2>

                    <div className="delete-buttons">
                        <button
                            className="delete-confirm-btn"
                            onClick={handleLogout}
                        >
                            Yes
                        </button>

                        <button
                            className="delete-cancel-btn"
                            onClick={() => navigate("/")}
                        >
                            No
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Logout;