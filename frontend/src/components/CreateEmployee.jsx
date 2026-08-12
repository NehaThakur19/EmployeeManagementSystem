import { useState } from "react";

function CreateEmployee() {
    const [employee, setEmployee] = useState({
        id: "",
        name: "",
        email: "",
        phone: "",
        dob: "",
        address: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee((prevEmployee) => ({
            ...prevEmployee,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(employee);
    };

    return (

        <div>
            <h1>Input Details</h1>

            <label>ID:</label>
            <input
                type="number"
                name="id"
                value={employee.id}
                onChange={handleChange}
            />
            <br />

            <label> Name: </label>
            <input
                type="text"
                name="name"
                value={employee.name}
                onChange={handleChange}
            />
            <br />

            <label> Email: </label>
            <input
                type="email"
                name="email"
                value={employee.email}
                onChange={handleChange}
            />

            <br />

            <label> Phone: </label>
            <input
                type="text"
                name="phone"
                value={employee.phone}
                onChange={handleChange}
            />
            <br />

            <label> DOB: </label>
            <input
                type="date"
                name="dob"
                value={employee.dob}
                onChange={handleChange}
            />

            <br />

            <label> Address: </label>
            <input
                type="text"
                name="address"
                value={employee.address}
                onChange={handleChange}
            />

            <br />

            <button type="Submit">Submit</button>


        </div>
    );
}
export default CreateEmployee;