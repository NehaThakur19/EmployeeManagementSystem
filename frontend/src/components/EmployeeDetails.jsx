import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EmployeeDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    // const [department, setDepartment] = useState("");
    const [loading, setLoading] = useState(true);

    // const departments = [
    //     "IT",
    //     "HR",
    //     "Finance",
    //     "Marketing",
    //     "Sales",
    //     "Administration"
    // ];

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/employees/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Employee not found");
                }

                setEmployee(data);
                // setDepartment(data.department || "");
            } catch (error) {
                console.error("Error fetching employee:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [id]);

    // const handleDepartmentChange = async (e) => {
    //     const newDepartment = e.target.value;

    //     setDepartment(newDepartment);

    //     try {
    //         const response = await fetch(
    //             `http://localhost:5000/api/employees/${id}`,
    //             {
    //                 method: "PUT",
    //                 headers: {
    //                     "Content-Type": "application/json"
    //                 },
    //                 body: JSON.stringify({
    //                     department: newDepartment
    //                 })
    //             }
    //         );

    //         const data = await response.json();

    //         if (!response.ok) {
    //             throw new Error(data.message || "Failed to update department");
    //         }

    //         setEmployee(data);
    //     } catch (error) {
    //         console.error("Error updating department:", error);
    //     }
    // };

    if (loading) {
        return <p>Loading employee details...</p>;
    }

    if (!employee) {
        return (
            <div>
                <h2>Employee Not Found</h2>
                <button onClick={() => navigate("/")}>
                    Back to Employees
                </button>
            </div>
        );
    }

    return (
        <div className="employee-details-page">
            <div className="employee-details-card">

                <h2>Employee Details</h2>

                <div className="employee-photo">
                    <img
                        src={
                            employee.photo
                                ? `http://localhost:5000${employee.photo}`
                                : "/default-profile.png"
                        }
                        alt={employee.name}
                    />
                </div>

                <div className="employee-detail">
                    <strong>ID:</strong>
                    <span>{employee.id}</span>
                </div>

                <div className="employee-detail">
                    <strong>Name:</strong>
                    <span>{employee.name}</span>
                </div>

                <div className="employee-detail">
                    <strong>Email:</strong>
                    <span>{employee.email}</span>
                </div>

                <div className="employee-detail">
                    <strong>Department:</strong>
                    <span>{employee.department}</span>
                </div>
                <div className="employee-detail">
                    <strong>Marital Status:</strong>
                    <span>{employee.maritalStatus}</span>
                </div>

                <div className="employee-detail">
                    <strong>Employee Type:</strong>
                    <span>{employee.employeeType}</span>
                </div>
                <p>
                    <strong>Monthly Salary:</strong>{" "}
                    Rs. {Number(employee.salary || 0).toLocaleString("en-IN")}
                </p>

                <div className="employee-actions">
                    <button onClick={() => navigate(`/edit/${employee.id}`)}>
                        Edit Employee
                    </button>

                    <button onClick={() => navigate("/")}>
                        Back to Employees
                    </button>
                </div>

            </div>
        </div >
    );
}

export default EmployeeDetails;