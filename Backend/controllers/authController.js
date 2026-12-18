const User = require("../models/User");
const Employee = require("../models/Employee");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendVerificationEmail = require("../utils/sendEmail");
const nodemailer = require("nodemailer");

//user register
const registerUser = async (req, res) => {
    try {
        console.log("Register API called");
        const { name, email, password } = req.body;

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(400).json({
                message: "email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = crypto.randomBytes(32).toString("hex");

        const user = new User({
            name,
            email,
            password: hashedPassword,
            verificationToken
        });

        await user.save();
        await sendVerificationEmail(email, verificationToken);

        console.log(user);

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Login User 
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email please register first"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }
        if (!user.isVerified) {
            return res.status(400).json({
                message: "Please verify your email before logging in"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//Email verification
const verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;

        const user = await User.findOne({
            verificationToken: token
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired verification link"
            });
        }

        user.isVerified = true;
        user.verificationToken = undefined;

        await user.save();

        res.status(200).json({
            message: "Email verified successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Getting logged in user's information
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const employee = await Employee.findOne({
            email: user.email
        });

        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            employeeId: employee ? employee.id : null,
            profilePhoto: employee ? employee.photo : ""
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};
module.exports = { registerUser, loginUser, verifyEmail, getMe };