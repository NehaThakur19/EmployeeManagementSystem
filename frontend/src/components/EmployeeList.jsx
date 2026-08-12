import { employees } from "../models/Employee";
import { useNavigate } from "react-router-dom";

function EmployeeList() {
    const navigate = useNavigate();

    function ClickButton() {
        console.log("Create New Employee button clicked");
    }

    return (
        <div className="employee-container">
            <div className="new-button">
                <button onClick={() => navigate("/create")}>
                    Create New Employee
                </button>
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
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.dob}</td>
                            <td>{employee.address}</td>
                            <td>
                                <button>Edit</button>
                                <button onClick={() => navigate(`/delete/${employee.id}`)}>
                                    Delete
                                </button>                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;

// map()   using pattern
// {array.map((item) => (
//   <element>
//     {item.something}
//   </element>
// ))}
