import "./App.css";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import EmployeeList from "./components/EmployeeList";
import DepartmentList from "./components/DepartmentList";
import CreateEmployee from "./components/CreateEmployee";
import DeleteEmployee from "./components/DeleteEmployee";
import EditEmployee from "./components/EditEmployee";
import EmployeeDetails from "./components/EmployeeDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import VerifyEmail from "./components/VerifyEmail";
import CreateDepartment from "./components/CreateDepartment";
import EditDepartment from "./components/Editdepartment";
import DeleteDepartment from "./components/DeleteDepartment";
import Logout from "./components/Logout";
import Tax from "./components/Tax";
import Layout from "./components/Layout";

import { employees as initialEmployees } from "./models/Employee";

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  return (
    <BrowserRouter>
      <div className="app">

        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/verify-email/:token"
            element={<VerifyEmail />}
          />

          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >

            <Route
              path="/logout"
              element={<Logout />}
            />

            <Route
              path="/tax/:id"
              element={<Tax />}
            />

            <Route
              path="/departments"
              element={<DepartmentList />}
            />

            <Route
              path="/edit-department/:id"
              element={<EditDepartment />}
            />

            <Route
              path="/create-department"
              element={<CreateDepartment />}
            />

            <Route
              path="/delete-department/:id"
              element={<DeleteDepartment />}
            />

            <Route
              path="/"
              element={
                <EmployeeList
                  employees={employees}
                />
              }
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
              path="/edit/:id"
              element={<EditEmployee />}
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

            <Route
              path="/employee/:id"
              element={<EmployeeDetails />}
            />

          </Route>

        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;