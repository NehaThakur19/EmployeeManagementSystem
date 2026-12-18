import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";


function DepartmentList() {
    const [departments, setDepartments] = useState([]);
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const departmentsPerPage = 5;

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/departments"
                );

                const data = await response.json();

                setDepartments(data);
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        };

        fetchDepartments();
    }, []);
    ///// pagination in department
    useEffect(() => {
        const newTotalPages = Math.ceil(departments.length / departmentsPerPage);

        if (currentPage > newTotalPages) {
            setCurrentPage(Math.max(1, newTotalPages));
        }
    }, [departments.length, currentPage]);


    const filteredDepartments = departments.filter((department) =>
        department.name.toLowerCase().includes(keyword.toLowerCase())
    );
    const indexOfLastDepartment = currentPage * departmentsPerPage;
    const indexOfFirstDepartment = indexOfLastDepartment - departmentsPerPage;

    const currentDepartments = departments.slice(
        indexOfFirstDepartment,
        indexOfLastDepartment
    );

    const totalPages = Math.ceil(departments.length / departmentsPerPage);

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <>

            <div className="department-container">
                <h2>Department Management</h2>

                <button className="create-button" onClick={() => navigate("/create-department")}>
                    Create Department
                </button>

                <div className="search-container">
                    <FaSearch className="search-icon" />

                    <input
                        className="search-box"
                        type="text"
                        placeholder="Search department..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Department Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentDepartments.map((department) => (
                            <tr key={department._id}>
                                <td>{department.id}</td>
                                <td>{department.name}</td>

                                <td>
                                    <button
                                        onClick={() =>
                                            navigate(`/edit-department/${department.id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            navigate(`/delete-department/${department.id}`)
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
        </>
    );
}

export default DepartmentList;