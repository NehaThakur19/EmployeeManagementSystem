import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

function EmployeeList() {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [currentPage, setCurrentPage] = useState(1);   // for pagination
    const employeesPerPage = 5;

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const url = keyword
                    ? `http://localhost:5000/api/employees/search?keyword=${encodeURIComponent(keyword)}`
                    : "http://localhost:5000/api/employees";

                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch employees");
                }

                setEmployees(data);
            } catch (error) {
                console.error("Error fetching employees:", error);
            }
        };

        fetchEmployees();
    }, [keyword]);

    const indexOfLastEmployee = currentPage * employeesPerPage;
    const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;

    const currentEmployees = employees.slice(
        indexOfFirstEmployee,
        indexOfLastEmployee
    );

    const totalPages = Math.ceil(employees.length / employeesPerPage);

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <div className="employee-container">
            <h2>Employee Dashboard</h2>

            <div className="new-button">
                <button onClick={() => navigate("/create")}>
                    Create New Employee
                </button>
            </div>

            <div className="search-container">
                <FaSearch className="search-icon" />

                <input
                    className="search-box"
                    type="text"
                    placeholder="Search employee..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>DOB</th>
                        <th>Address</th>
                        <th>Department</th>
                        <th>Tax</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {currentEmployees.map((employee) => (
                        <tr key={employee._id}>
                            <td>{employee.id}</td>

                            <td
                                onClick={() =>
                                    navigate(`/employee/${employee._id}`)
                                }
                                className="employee-name"
                            >
                                {employee.name}
                            </td>

                            <td>{employee.email}</td>
                            <td>{employee.phone}</td>

                            <td>
                                {employee.dob
                                    ? new Date(employee.dob).toLocaleDateString(
                                        "en-US",
                                        {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric"
                                        }
                                    )
                                    : ""}
                            </td>

                            <td>{employee.address}</td>
                            <td>{employee.department}</td>

                            <td>
                                <button
                                    onClick={() =>
                                        navigate(`/tax/${employee._id}`)
                                    }
                                >
                                    Tax
                                </button>
                            </td>

                            <td>
                                <button
                                    onClick={() =>
                                        navigate(`/edit/${employee._id}`)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        navigate(`/delete/${employee._id}`)
                                    }
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>


            <div className="pagination">
                <button
                    className="pagination-arrow"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                >
                    ‹
                </button>

                {pageNumbers.map((page) => (
                    <button
                        key={page}
                        className={`page-number ${currentPage === page ? "current-page" : ""
                            }`}
                        onClick={() => setCurrentPage(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                    >
                        {page}
                    </button>
                ))}

                <button
                    className="pagination-arrow"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                    aria-label="Next page"
                >
                    ›
                </button>
            </div>


        </div>
    );
}

export default EmployeeList;