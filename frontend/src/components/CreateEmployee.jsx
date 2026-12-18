import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CreateEmployee() {
    const navigate = useNavigate();
    const [photo, setPhoto] = useState(null);
    const [departments, setDepartments] = useState([]);

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        phone: "",
        dob: "",
        address: "",
        department: "",
        salary: "",
        maritalStatus: "",
        employeeType: ""
    });


    const [errors, setErrors] = useState({});
    // Get departments from backend 
    useEffect(() => {
        fetch("http://localhost:5000/api/departments")
            .then((response) => response.json())
            .then((data) => {
                console.log("Departments:", data);
                setDepartments(data);
            }).catch((error) => {
                console.log("Error fetching departments:", error);
            });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee((prevEmployee) => ({ ...prevEmployee, [name]: value }));
    };
    // Name validation 
    const validateName = (name) => {
        if (name.trim() === "") {
            return "Name is required";

        }

        if (name.length < 2) {
            return "Name must be at least 2 characters";
        }
        if (name.length > 50) {
            return "Name must not exceed 50 characters";
        }
        if (!/^[A-Za-z\s]+$/.test(name)) {
            return "Name can only contain letters and spaces";
        } return "";
    };
    // Email validation
    const validateEmail = (email) => {
        if (email.trim() === "") {
            return "Email is required";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Please enter a valid email address";
        } return "";
    };
    // Phone validation
    const validatePhone = (phone) => {
        if (phone.trim() === "") {
            return "Phone number is required";
        }
        if (!/^(98|97)\d{8}$/.test(phone)) {
            return "Please enter a valid 10-digit phone number";
        }
        return "";
    };
    // DOB validation 
    const validateDOB = (dob) => {
        if (dob.trim() === "") {
            return "Date of birth is required";
        }
        const selectedDate = new Date(dob);
        const today = new Date();
        if (selectedDate > today) {
            return "Date of birth cannot be in the future";
        }
        return "";
    };
    // Address validation 
    const validateAddress = (address) => {
        if (address.trim() === "") {
            return "Address is required";
        }
        if (address.trim().length < 3) {
            return "Address must be at least 3 characters";
        }
        if (address.trim().length > 100) {
            return "Address must not exceed 100 characters";
        }
        return "";
    };
    // Department validation 
    const validateDepartment = (department) => {
        if (department.trim() === "") {
            return "Department is required";
        }
        return "";
    };
    const validateMaritalStatus = (maritalStatus) => {
        if (maritalStatus.trim() === "") {
            return "Marital status is required";
        }
        return "";
    };

    const validateEmployeeType = (employeeType) => {
        if (employeeType.trim() === "") {
            return "Employee type is required";
        }
        return "";
    };

    const validateSalary = (salary) => {
        if (salary === "") {
            return "Monthly salary is required";
        }

        if (!Number.isFinite(Number(salary)) || Number(salary) < 0) {
            return "Salary must be a valid non-negative number";
        }

        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nameError = validateName(employee.name);
        const emailError = validateEmail(employee.email);
        const phoneError = validatePhone(employee.phone);
        const dobError = validateDOB(employee.dob);
        const addressError = validateAddress(employee.address);
        const departmentError = validateDepartment(employee.department);
        const maritalStatusError = validateMaritalStatus(employee.maritalStatus);
        const employeeTypeError = validateEmployeeType(employee.employeeType);
        const salaryError = validateSalary(employee.salary);

        if (nameError || emailError || phoneError || dobError || addressError || departmentError || maritalStatusError || employeeTypeError || salaryError) {
            setErrors({
                name: nameError,
                email: emailError,
                phone: phoneError,
                dob: dobError,
                address: addressError,
                department: departmentError,
                maritalStatus: maritalStatusError,
                employeeType: employeeTypeError,
                salary: salaryError
            });
            return;
        } setErrors({});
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


        if (photo) { formData.append("photo", photo); }
        const response = await fetch("http://localhost:5000/api/employees",
            { method: "POST", body: formData });

        const data = await response.json();
        console.log(data);
        // Stop if backend validation fails
        if (!response.ok) {
            setErrors({ backend: data.message });
            return;
        }
        navigate("/");
    };
    return (

        <div className="create-page">
            <div className="create-card">
                <div className="form-header">
                    <h1>Create Employee</h1>
                    <p>Enter the employee's information below</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    {/* Photo and Name */}
                    <div className="form-group">
                        <label>Employee Photo</label>
                        <input type="file"
                            accept="image/*"
                            onChange={(e) => setPhoto(e.target.files[0])}
                        />

                        <label>Name</label>
                        <input type="text"
                            name="name"
                            placeholder="Enter full name"
                            value={employee.name} onChange={handleChange}
                        />

                        {errors.name &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.name}
                            </p>
                            )}
                    </div>


                    {/* Email */}
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email"
                            placeholder="Enter email address"
                            value={employee.email} onChange={handleChange}
                        />

                        {errors.email &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.email}
                            </p>
                            )}
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label>Phone</label>
                        <input type="text" name="phone"
                            placeholder="Enter phone number"
                            value={employee.phone} onChange={handleChange} required
                        />

                        {errors.phone &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.phone}
                            </p>
                            )}
                    </div>

                    {/* Date of Birth */}
                    <div className="form-group">
                        <label>

                            Date of Birth
                        </label>
                        <input type="date"
                            name="dob" value={employee.dob}

                            onChange={handleChange} required
                        />

                        {errors.dob &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.dob}
                            </p>
                            )}
                    </div>

                    {/* Department */}
                    <div className="form-group">
                        <label>Department</label>
                        <select name="department" value={employee.department}
                            onChange={handleChange} required
                        >
                            <option value="">
                                Select Department
                            </option>
                            {departments.map((department) =>
                            (<option key={department._id}
                                value={department.name}
                            >
                                {department.name}
                            </option>
                            ))}
                        </select>

                        {errors.department &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.department}
                            </p>
                            )}
                    </div>

                    {/* Address */}
                    <div className="form-group">
                        <label>Address</label>
                        <input type="text" name="address" placeholder="Enter address"
                            value={employee.address}
                            onChange={handleChange} required
                        />

                        {errors.address &&
                            (<p style={{ color: "red", marginTop: "5px" }}
                            >
                                {errors.address}
                            </p>
                            )}
                    </div>
                    {/* Marital Status */}
                    <div className="form-group">
                        <label>Marital Status</label>

                        <div className="radio-group">
                            <label>
                                <input
                                    type="radio"
                                    name="maritalStatus"
                                    value="Single"
                                    checked={employee.maritalStatus === "Single"}
                                    onChange={handleChange}
                                />
                                Single
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="maritalStatus"
                                    value="Married"
                                    checked={employee.maritalStatus === "Married"}
                                    onChange={handleChange}
                                />
                                Married
                            </label>
                        </div>

                        {errors.maritalStatus && (
                            <p style={{ color: "red", marginTop: "5px" }}>
                                {errors.maritalStatus}
                            </p>
                        )}
                    </div>

                    {/* Employee Type */}
                    <div className="form-group">
                        <label>Employee Type</label>

                        <div className="radio-group">
                            <label>
                                <input
                                    type="radio"
                                    name="employeeType"
                                    value="Full-time"
                                    checked={employee.employeeType === "Full-time"}
                                    onChange={handleChange}
                                />
                                Full-time
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="employeeType"
                                    value="Part-time"
                                    checked={employee.employeeType === "Part-time"}
                                    onChange={handleChange}
                                />
                                Part-time
                            </label>
                        </div>

                        {errors.employeeType && (
                            <p style={{ color: "red", marginTop: "5px" }}>
                                {errors.employeeType}
                            </p>
                        )}
                    </div>
                    <div className="form-group">
                        <label>Monthly Salary</label>
                        <input
                            type="number"
                            name="salary"
                            value={employee.salary}
                            onChange={(e) =>
                                setEmployee({
                                    ...employee,
                                    salary: e.target.value
                                })
                            }
                            placeholder="Enter monthly salary"
                        />
                    </div>

                    {errors.salary && (
                        <p style={{ color: "red", marginTop: "5px" }}>
                            {errors.salary}
                        </p>
                    )}


                    {/* Backend Error */}
                    {errors.backend &&
                        (<p style={{ color: "red", marginBottom: "10px" }}
                        >
                            {errors.backend}
                        </p>
                        )}

                    {/* Buttons */}
                    <button type="button"
                        className="cancel-btn"
                        onClick={() => navigate("/")}
                    >
                        Cancel
                    </button>

                    <button type="submit" className="submit-btn"
                    >
                        Create Employee
                    </button>
                </form>
            </div>
        </div>
    );
} export default CreateEmployee;