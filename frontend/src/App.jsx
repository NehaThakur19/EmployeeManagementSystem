import "./App.css";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";
import DeleteEmployee from "./components/DeleteEmployee";

import { employees as initialEmployees } from "./models/Employee";

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  return (
    <BrowserRouter>
      <div className="app">
        <h1>Employee Management System</h1>

        <Routes>
          <Route
            path="/"
            element={<EmployeeList employees={employees} />}
          />

          <Route
            path="/create"
            element={
              <CreateEmployee
                employees={employees}
                setEmployees={setEmployees}
              />
            }
          />

          <Route
            path="/delete/:id"
            element={
              <DeleteEmployee
                employees={employees}
                setEmployees={setEmployees}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;