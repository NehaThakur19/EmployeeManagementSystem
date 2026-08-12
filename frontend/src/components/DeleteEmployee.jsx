import { useNavigate, useParams } from "react-router-dom";

function DeleteEmployee({ employees, setEmployees }) {
    const navigate = useNavigate();
    const { id } = useParams();

    const employee = employees.find(
        (employee) => employee.id === Number(id)
    );

    const handleDelete = () => {
        setEmployees((prevEmployees) =>
            prevEmployees.filter(
                (employee) => employee.id !== Number(id)
            )
        );

        navigate("/");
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