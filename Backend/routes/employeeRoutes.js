const express = require("express");
const {
    createEmployee,
    getEmployees,
    searchEmployees,
    updateEmployee,
    deleteEmployee,
    getEmployeeById
} = require("../controllers/employeeControllers");
const upload = require("../middleware/upload");
const router = express.Router();

router.post("/", upload.single("photo"), createEmployee);

router.get("/", getEmployees);
router.get("/search", searchEmployees);
router.get("/:id", getEmployeeById);

router.put("/:id", upload.single("photo"), updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;




//import API 