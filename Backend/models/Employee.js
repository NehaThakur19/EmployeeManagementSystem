const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
        match: /^[A-Za-z\s]+$/
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        match: /^(98|97)\d{8}$/
    },
    dob: {
        type: Date,
        required: true,
        validate: {
            validator: function (value) {
                return value <= new Date();
            },
            message: "Date of birth cannot be in the future"
        }
    },
    address: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100
    },
    department: {
        type: String,
        required: true
    },
    photo: {
        type: String,
    },
    salary: {
        type: Number,
        required: true,
        min: 0
    },

    maritalStatus: {
        type: String,
        required: true,
        enum: ["Single", "Married"]
    },
    employeeType: {
        type: String,
        enum: ["Full-time", "Part-time"],
        required: true
    }
});
exports.employeeSchema = employeeSchema;

const Employee = mongoose.model("Employee", employeeSchema);
module.exports = Employee;