import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";


function DeleteEmployee() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);


    useEffect(() => {
        fetch(`http://localhost:5000/api/employees/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setEmployee(data);
            })
            .catch((error) => {
                console.error("Error fetching employee:", error);
            });
    }, [id]);

    const handleDelete = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/employees/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete employee");
            }

            console.log(data);
            navigate("/");
        } catch (error) {
            console.error("Error deleting employee:", error);
            alert(error.message);
        }
    };
    return (
        <div>
            <h2>Delete Employee</h2>

            <p>Are you sure you want to delete this employee?</p>

            {employee && (
                <p>
                    Employee: <strong>{employee.name}</strong>
                </p>
            )}

            <button className="delete-confirm-btn" onClick={handleDelete}>
                Yes, Delete
            </button>

            <button className="cancel-btn" onClick={() => navigate("/")}>
                Cancel
            </button>
        </div>
    );
}

export default DeleteEmployee;