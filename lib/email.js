import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'ethereal.user@ethereal.email', // Replace with real credentials or env vars
        pass: 'ethereal.pass',
    },
});

export async function sendEmail(to, subject, text) {
    // For local development without real credentials, we'll just log it.
    // In production, use environment variables for SMTP.
    if (!process.env.SMTP_USER) {
        console.log(`[MOCK EMAIL] To: ${to} | Subject: ${subject} | Body: ${text}`);
        return;
    }

    try {
        await transporter.sendMail({
            from: '"IT Support" <support@company.com>',
            to,
            subject,
            text,
        });
    } catch (error) {
        console.error('Error sending email:', error);
    }
}
