const express = require("express");

const { createDepartment, getDepartment, getDepartmentById, updateDepartment, deleteDepartment } = require("../controllers/departmentControllers");

const router = express.Router();

router.post("/", createDepartment);
router.get("/", getDepartment);
router.get("/:id", getDepartmentById);
router.put("/:id", updateDepartment);
router.delete("/:id", deleteDepartment);


module.exports = router;