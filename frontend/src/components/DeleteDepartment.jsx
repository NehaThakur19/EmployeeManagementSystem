import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function DeleteDepartment() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [error, setError] = useState("");

    const handleDelete = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/departments/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to delete department");
                return;
            }

            navigate("/departments");

        } catch (error) {
            console.error("Delete department error:", error);
            setError("Something went wrong");
        }
    };

    return (
        <>

            <div className="department-form-container">
                <h2>Delete Department</h2>

                <p>
                    Are you sure you want to delete this department?
                </p>

                {error && (
                    <p className="department-error">
                        {error}
                    </p>
                )}

                <div className="department-form-buttons">

                    <button
                        type="button"
                        className="create-department-btn"
                        onClick={handleDelete}
                    >
                        Yes, Delete
                    </button>

                    <button
                        type="button"
                        className="cancel-department-btn"
                        onClick={() => navigate("/departments")}
                    >
                        Cancel
                    </button>

                </div>
            </div>
        </>
    );
}

export default DeleteDepartment;