import nodemailer from "nodemailer";

export async function sendOtpEmail({ to, otp }) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"GoFood App" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Your OTP Code",
      text: `Your OTP code is ${otp}. It will expire in 10 minutes.`,
      html: `<p>Your OTP code is <b>${otp}</b>. It will expire in 10 minutes.</p>`,
    });

    console.log(`✅ OTP email sent to ${to}`);
  } catch (err) {
    console.error("❌ Error sending email:", err);
    throw err;
  }
}
