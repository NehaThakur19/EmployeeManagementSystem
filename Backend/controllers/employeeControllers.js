
const Employee = require("../models/Employee");

// Create Employee
const createEmployee = async (req, res) => {
    try {
        const lastEmployee = await Employee.findOne().sort({ id: -1 });
        const nextId = lastEmployee ? lastEmployee.id + 1 : 1;

        const employee = await Employee.create({
            ...req.body,
            id: nextId,
            photo: req.file ? `/uploads/${req.file.filename}` : ""
        });

        res.status(201).json(employee);
    } catch (error) {
        console.log("Create Employee Error:", error);
        res.status(400).json({ message: error.message });
    }
};

// Get All Employees
const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Search Employees
const searchEmployees = async (req, res) => {
    try {
        const { keyword } = req.query;

        const employees = await Employee.find({
            $or: [
                { name: { $regex: keyword || "", $options: "i" } },
                { email: { $regex: keyword || "", $options: "i" } },
                { department: { $regex: keyword || "", $options: "i" } }
            ]
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Employee by MongoDB _id OR numeric employee ID
const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        let employee;

        if (/^\d+$/.test(id)) {
            employee = await Employee.findOne({ id: Number(id) });
        } else {
            employee = await Employee.findById(id);
        }

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(employee);
    } catch (error) {
        console.log("Get Employee Error:", error);
        res.status(400).json({ message: error.message });
    }
};

// Update Employee by MongoDB _id

const mongoose = require("mongoose");

// Update Employee by MongoDB _id or numeric employee ID
const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.file) {
            updateData.photo = `/uploads/${req.file.filename}`;
        }

        let employee;

        if (/^\d+$/.test(id)) {
            employee = await Employee.findOneAndUpdate(
                { id: Number(id) },
                updateData,
                { new: true, runValidators: true }
            );
        } else if (mongoose.Types.ObjectId.isValid(id)) {
            employee = await Employee.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            );
        } else {
            return res.status(400).json({
                message: "Invalid employee ID"
            });
        }

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(employee);
    } catch (error) {
        console.log("Update Employee Error:", error);
        res.status(400).json({ message: error.message });
    }
};


// Delete Employee by MongoDB _id
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        // Renumber remaining employees' display IDs
        const employees = await Employee.find().sort({ id: 1 });

        for (let i = 0; i < employees.length; i++) {
            employees[i].id = i + 1;
            await employees[i].save();
        }

        res.status(200).json({
            message: "Employee deleted successfully"
        });
    } catch (error) {
        console.log("Delete Employee Error:", error);
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    searchEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
