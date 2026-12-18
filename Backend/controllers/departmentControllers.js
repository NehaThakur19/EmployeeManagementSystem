const Department = require("../models/Department");


const createDepartment = async (req, res) => {
    try {
        const { name, description } = req.body;

        const lastDepartment = await Department.findOne().sort({ id: -1 });
        const nextId = lastDepartment ? lastDepartment.id + 1 : 1;

        const department = new Department({
            id: nextId,
            name: name,
            description: description
        });

        await department.save();

        res.status(201).json(department);

    } catch (error) {
        console.log("Create Department Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

const getDepartment = async (req, res) => {
    try {
        const departments = await Department.find();
        res.status(200).json(departments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findOne({
            id: Number(req.params.id)
        });

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json(department);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const updateDepartment = async (req, res) => {
    try {
        const department = await Department.findOneAndUpdate(
            { id: Number(req.params.id) },
            { name: req.body.name, description: req.body.description },
            { new: true, runValidators: true }
        );

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json(department);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const deleteDepartment = async (req, res) => {
    try {
        const deletedId = Number(req.params.id);

        const department = await Department.findOneAndDelete({
            id: deletedId
        });

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        const departments = await Department.find().sort({ id: 1 });

        for (let i = 0; i < departments.length; i++) {
            departments[i].id = i + 1;
            await departments[i].save();
        }

        res.status(200).json({
            message: "Department deleted successfully"
        });

    } catch (error) {
        console.log("Delete Department Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createDepartment,
    getDepartment,
    getDepartmentById,
    updateDepartment,
    deleteDepartment
};