
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Security Enhancement: Prevent HTML injection/XSS in the generated email body
  // Explicitly coercing to String prevents array/object bypass of string-based filtering.
  const sanitizeHTML = (str) => {
    return String(str).replace(/[&<>'"]/g, (tag) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  };

  const safeNameHtml = name ? sanitizeHTML(name) : 'Anonymous';
  const safeMessageHtml = sanitizeHTML(message);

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
    const info = await transporter.sendMail({
      from: `"Portfolio Bot" <${process.env.EMAIL_USER}>`,
      to: "60321021@udst.edu.qa", // The requested recipient
      subject: `New Suggestion from ${name || 'Anonymous'}`, // Plain text, no HTML escaping
      text: message, // Plain text, no HTML escaping
      html: `
        <div style="font-family: monospace; padding: 20px; background: #000; color: #fff;">
          <h2 style="color: #C59401;">INCOMING TRANSMISSION</h2>
          <p><strong>SOURCE:</strong> ${safeNameHtml}</p>
          <hr style="border: 1px solid #333;" />
          <p style="white-space: pre-wrap;">${safeMessageHtml}</p>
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
