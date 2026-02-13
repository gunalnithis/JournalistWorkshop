require("dotenv").config();
const nodemailer = require("nodemailer");

async function testBrevoSMTP() {
  console.log("--- Brevo SMTP Diagnostics ---");
  
  const host = "smtp-relay.brevo.com";
  const port = 587;
  const user = process.env.BREVO_SMTP_USER;
  const pass = process.env.BREVO_API_KEY;
  const from = process.env.EMAIL_FROM;

  console.log(`Connecting to: ${host}:${port}`);
  console.log(`User (Login): ${user}`);
  console.log(`From (Sender): ${from}`);
  
  if (!user || !pass) {
    console.error("❌ Missing BREVO_SMTP_USER or BREVO_API_KEY in .env");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: host,
    port: port,
    secure: false, // true for 465, false for other ports
    auth: {
      user: user,
      pass: pass,
    },
  });

  try {
    console.log("Verifying connection...");
    await transporter.verify();
    console.log("✅ SMTP Connection Successful!");

    console.log("Sending test email...");
    const info = await transporter.sendMail({
      from: `"${from}" <${from}>`,
      to: from,
      subject: "Brevo SMTP Test",
      text: "If you see this, your Brevo SMTP is working!",
      html: "<b>If you see this, your Brevo SMTP is working!</b>",
    });

    console.log("✅ Email sent!");
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error("❌ SMTP Error!");
    console.error("Message:", error.message);
    if (error.response) {
      console.error("Response:", error.response);
    }
    console.log("\n--- Troubleshooting ---");
    console.log("1. Go to: https://app.brevo.com/settings/keys/smtp");
    console.log("2. Copy the EXACT 'Login' value (it might not be your email).");
    console.log("3. Copy the EXACT 'Master Password' or generate a new 'SMTP Key'.");
    console.log("4. Update your .env file with these values.");
  }
}

testBrevoSMTP();
