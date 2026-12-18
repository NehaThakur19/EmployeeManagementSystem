import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [image, setImage] = useState(null);
    const [departments, setDepartments] = useState([]);

    // Get employee data
    useEffect(() => {
        fetch(`http://localhost:5000/api/employees/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Employee not found");
                }

                return response.json();
            })
            .then((data) => {
                setEmployee(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching employee:", error);
                setLoading(false);
            });
    }, [id]);

    // Get departments
    useEffect(() => {
        fetch("http://localhost:5000/api/departments")
            .then((response) => response.json())
            .then((data) => {
                setDepartments(data);
            })
            .catch((error) => {
                console.error("Error fetching departments:", error);
            });
    }, []);

    // Update employee
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("name", employee.name);
        formData.append("email", employee.email);
        formData.append("phone", employee.phone);
        formData.append("dob", employee.dob);
        formData.append("address", employee.address);
        formData.append("department", employee.department);
        formData.append("maritalStatus", employee.maritalStatus);
        formData.append("employeeType", employee.employeeType);
        formData.append("salary", employee.salary);

        if (image) {
            formData.append("photo", image);
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/employees/${id}`,
                {
                    method: "PUT",
                    body: formData,
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                console.log("Backend error:", errorData);
                throw new Error(errorData.message || "Failed to update employee");
            }

            const data = await response.json();

            console.log("Updated employee:", data);

            navigate("/");
        } catch (error) {
            console.error("Error updating employee:", error);
        }
    };

    if (loading) {
        return <p>Loading employee...</p>;
    }

    if (!employee) {
        return <p>Employee not found.</p>;
    }

    return (
        <div className="edit-page">
            <div className="edit-container">

                <div className="edit-header">
                    <h1>Edit Employee</h1>
                    <p>Update employee information</p>
                </div>

                <form
                    className="edit-form"
                    onSubmit={handleSubmit}
                >

                    <div className="edit-form-row">

                        <div className="edit-form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                value={employee.name || ""}
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div className="edit-form-group">
                            <label>Email</label>

                            <input
                                type="email"
                                value={employee.email || ""}
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        email: e.target.value,
                                    })
                                }
                            />
                        </div>

                    </div>

                    <div className="edit-form-row">

                        <div className="edit-form-group">
                            <label>Phone</label>

                            <input
                                type="text"
                                value={employee.phone || ""}
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        phone: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div className="edit-form-group">
                            <label>Date of Birth</label>

                            <input
                                type="date"
                                value={
                                    employee.dob
                                        ? employee.dob.substring(0, 10)
                                        : ""
                                }
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        dob: e.target.value,
                                    })
                                }
                            />
                        </div>

                    </div>

                    <div className="edit-form-group">
                        <label>Address</label>

                        <input
                            type="text"
                            value={employee.address || ""}
                            onChange={(e) =>
                                setEmployee({
                                    ...employee,
                                    address: e.target.value,
                                })
                            }
                        />
                    </div>

                    <div className="edit-form-row">

                        <div className="edit-form-group">
                            <label>Department</label>

                            <select
                                value={employee.department || ""}
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        department: e.target.value,
                                    })
                                }
                            >
                                <option value="">
                                    Select Department
                                </option>

                                {departments.map((department) => (
                                    <option
                                        key={department._id}
                                        value={department.name}
                                    >
                                        {department.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Monthly Salary</label>
                            <input
                                type="number"
                                name="salary"
                                value={employee.salary ?? ""}
                                onChange={(e) =>
                                    setEmployee({
                                        ...employee,
                                        salary: e.target.value
                                    })
                                }
                                placeholder="Enter monthly salary"
                                min="0"
                            />
                        </div>

                        <div className="edit-form-row">

                            <div className="edit-form-group">
                                <label>Marital Status</label>

                                <div className="edit-radio-group">

                                    <label className="edit-radio-label">
                                        <input
                                            type="radio"
                                            name="maritalStatus"
                                            value="Single"
                                            checked={employee.maritalStatus === "Single"}
                                            onChange={(e) =>
                                                setEmployee({
                                                    ...employee,
                                                    maritalStatus: e.target.value,
                                                })
                                            }
                                        />
                                        Single
                                    </label>

                                    <label className="edit-radio-label">
                                        <input
                                            type="radio"
                                            name="maritalStatus"
                                            value="Married"
                                            checked={employee.maritalStatus === "Married"}
                                            onChange={(e) =>
                                                setEmployee({
                                                    ...employee,
                                                    maritalStatus: e.target.value,
                                                })
                                            }
                                        />
                                        Married
                                    </label>

                                </div>
                            </div>

                            <div className="edit-form-group">
                                <label>Employee Type</label>

                                <div className="edit-radio-group">

                                    <label className="edit-radio-label">
                                        <input
                                            type="radio"
                                            name="employeeType"
                                            value="Full Time"
                                            checked={employee.employeeType === "Full Time"}
                                            onChange={(e) =>
                                                setEmployee({
                                                    ...employee,
                                                    employeeType: e.target.value,
                                                })
                                            }
                                        />
                                        Full Time
                                    </label>

                                    <label className="edit-radio-label">
                                        <input
                                            type="radio"
                                            name="employeeType"
                                            value="Part Time"
                                            checked={employee.employeeType === "Part Time"}
                                            onChange={(e) =>
                                                setEmployee({
                                                    ...employee,
                                                    employeeType: e.target.value,
                                                })
                                            }
                                        />
                                        Part Time
                                    </label>

                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="edit-form-group">
                        <label>Profile Photo</label>

                        <input
                            className="edit-file-input"
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setImage(e.target.files[0])
                            }
                        />
                    </div>

                    <div className="edit-actions">

                        <button
                            type="button"
                            className="edit-cancel-btn"
                            onClick={() => navigate("/")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="edit-update-btn"
                        >
                            Update Employee
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditEmployee;