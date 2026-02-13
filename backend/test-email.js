require("dotenv").config();
const nodemailer = require("nodemailer");

async function testEmail() {
    console.log("--- Testing Brevo SMTP with provided credentials ---");
    
    let transporter = nodemailer.createTransport({
        host: "smtp-relay.brevo.com",
        port: 587,
        secure: false, // TLS
        auth: {
            user: "a1d888001@smtp-brevo.com",
            pass: process.env.BREVO_SMTP_KEY // Using the key from your .env
        }
    });

    try {
        const info = await transporter.sendMail({
            from: '"Gunal" <a1d888001@smtp-brevo.com>',
            to: "gunalnithis08@gmail.com",
            subject: "Your OTP",
            text: "123456"
        });
        console.log("✅ Email sent successfully:", info.response);
    } catch (err) {
        console.error("❌ Email failed:", err);
    }
}

testEmail();
