const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendVerificationEmail = async (email, token) => {
    const verificationUrl = `${process.env.BASE_URL}/verify-email/${token}`;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Verify your email",
        html: `
            <p>Please click the link below to verify your email:</p>
            <a href="${verificationUrl}">Verify Email</a>
        `
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendVerificationEmail;