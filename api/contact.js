
import nodemailer from 'nodemailer';

// 🛡️ Sentinel: Escape HTML characters to prevent XSS/HTML Injection in emails
export function escapeHTML(str) {
  if (!str) return str;
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Configuration: 
  // Ensure you have EMAIL_USER and EMAIL_PASS set in your environment variables.
  // Example for Gmail: User is your address, Pass is an App Password (not your login password).
  const transporter = nodemailer.createTransport({
    service: 'gmail', // or your preferred provider
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASS, 
    },
  });

  try {
    const safeName = escapeHTML(name || 'Anonymous');
    const safeMessage = escapeHTML(message);

    const info = await transporter.sendMail({
      from: `"Portfolio Bot" <${process.env.EMAIL_USER}>`,
      to: "60321021@udst.edu.qa", // The requested recipient
      // 🛡️ Sentinel: Do not apply HTML escaping to plain-text properties (subject, text)
      // to avoid raw HTML entities showing up in the user's client.
      subject: `New Suggestion from ${name || 'Anonymous'}`,
      text: message,
      html: `
        <div style="font-family: monospace; padding: 20px; background: #000; color: #fff;">
          <h2 style="color: #C59401;">INCOMING TRANSMISSION</h2>
          <p><strong>SOURCE:</strong> ${safeName}</p>
          <hr style="border: 1px solid #333;" />
          <p style="white-space: pre-wrap;">${safeMessage}</p>
          <hr style="border: 1px solid #333;" />
          <p style="font-size: 10px; color: #666;">Sent from abed.page</p>
        </div>
      `,
    });

    console.log("Message sent: %s", info.messageId);
    return res.status(200).json({ success: true });

  } catch (error) {
    console.error("Email sending failed:", error);
    // Even if it fails (e.g. missing credentials in dev), we return an error so the UI knows.
    return res.status(500).json({ error: 'Failed to transmit message.' });
  }
}
