const nodemailer = require("nodemailer");

/**
 * Send verification email using Brevo SMTP
 */
const sendVerificationEmail = async (email, verificationCode) => {
  try {
    console.log(`[Brevo SMTP] Sending OTP to: ${email}`);

    const smtpKey = process.env.BREVO_SMTP_KEY;
    const smtpUser = process.env.BREVO_SMTP_USER;
    const senderEmail = process.env.EMAIL_FROM;
    const senderName = "SLPI Workshop Hub";

    if (!smtpKey || !smtpUser || !senderEmail) {
      console.error("❌ BREVO_SMTP_KEY, BREVO_SMTP_USER or EMAIL_FROM missing in .env");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      auth: {
        user: smtpUser,
        pass: smtpKey,
      }
    });

    const info = await transporter.sendMail({
      from: `"${senderName}" <${senderEmail}>`,
      to: email,
      subject: "Verify Your Account - SLPI Workshop Hub",
      html: `
        <h2>Your Verification Code</h2>
        <h1 style="letter-spacing:5px;">${verificationCode}</h1>
        <p>This code expires in 30 seconds.</p>
      `,
    });

    console.log("✅ Verification email sent successfully");
    return true;

  } catch (err) {
    console.error("❌ Email send failed:", err.message);
    return false;
  }
};

module.exports = { sendVerificationEmail };
