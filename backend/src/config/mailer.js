import nodemailer from "nodemailer";
import { Resend } from "resend";

// Old way: Gmail or another SMTP server (used only when RESEND_API_KEY is not set)
const smtp = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// New way: Resend (works on Render's free plan, because it uses HTTPS)
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

console.log(resend ? "Email: sending with Resend" : "Email: sending with SMTP");

const transporter = {
  async sendMail(options) {
    if (!resend) return smtp.sendMail(options);

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "PawHaven <onboarding@resend.dev>",
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    });

    // Resend returns an error object instead of throwing, so we throw it
    if (error) {
      throw new Error(error.message || "Resend could not send the email");
    }

    return data;
  },
};

export default transporter;