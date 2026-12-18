const express = require("express");
const mongoose = require("mongoose");
const employeeRoutes = require("./routes/employeeRoutes");
require("dotenv").config();
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const app = express();

app.use(cors());

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Employee Management System API");
});

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/employees", employeeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/departments", departmentRoutes);


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error);
    });

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});