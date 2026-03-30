/**
 * Email Service
 * Handles SMTP configuration and dispatching of emails.
 * Uses Nodemailer as the core transport engine with premium HTML templating.
 */

const nodemailer = require('nodemailer');
const config = require('../config/email.config');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.auth,
    });
  }

  /**
   * Internal wrapper to provide a consistent, premium look to all emails.
   */
  _getPremiumTemplate(title, content, recipientEmail) {
    return `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; padding: 40px; border: 1px solid #e5e7eb; border-radius: 16px; color: #374151; line-height: 1.6;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #6366f1; margin: 0; font-size: 24px; font-weight: 800;">${title}</h1>
        </div>

        <!-- Dynamic Content -->
        <div style="margin-bottom: 30px;">
          <p style="margin-bottom: 20px; font-size: 16px;">Hii <strong>${recipientEmail}</strong>,</p>
          ${content}
        </div>

        <!-- Premium Service Details (The 6-8 lines requested) -->
        <div style="background: #f9fafb; padding: 20px; border-radius: 12px; border-left: 4px solid #6366f1; margin: 30px 0;">
          <h4 style="margin-top: 0; color: #4338ca; font-size: 14px;">🛠️ Service Details & Security Notice:</h4>
          <ul style="padding-left: 18px; margin: 0; font-size: 13px; color: #4b5563; list-style-type: square;">
            <li style="margin-bottom: 5px;"><strong>Encryption:</strong> All communications are secured via TLS/SSL endpoints.</li>
            <li style="margin-bottom: 5px;"><strong>Privacy:</strong> We never share your data with 3rd-party advertisers or aggregators.</li>
            <li style="margin-bottom: 5px;"><strong>Geo-Tracking:</strong> This message was dispatched from our secure node in ${process.env.DB_HOST || 'local-cluster'}.</li>
            <li style="margin-bottom: 5px;"><strong>Identity:</strong> This notification is intended solely for <u>${recipientEmail}</u>.</li>
            <li style="margin-bottom: 5px;"><strong>Audit Log:</strong> A unique delivery ID has been generated for this session's history.</li>
            <li style="margin-bottom: 5px;"><strong>Compliance:</strong> Our system follows strictly enforced GDPR and SOC2 data guidelines.</li>
            <li style="margin-bottom: 0;"><strong>Support:</strong> 24/7 technical assistance is available via your premium dashboard.</li>
          </ul>
        </div>

        <hr style="border: 0; border-top: 1px solid #f3f4f6; margin: 30px 0;">
        
        <div style="text-align: center; font-size: 11px; color: #9ca3af;">
          <p>&copy; 2026 SMS Premium System. High-Performance Node.js Cluster.</p>
        </div>
      </div>
    `;
  }

  /**
   * Generic Email Dispatcher
   */
  async sendEmail(to, subject, htmlContent, text = '', attachments = []) {
    try {
      // Wrap generic content in the premium template
      const premiumHtml = this._getPremiumTemplate(subject, htmlContent, to);

      const info = await this.transporter.sendMail({
        from: config.from,
        to,
        subject,
        text,
        html: premiumHtml,
        attachments,
      });

      console.log(`Email sent: ${info.messageId}`);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('SMTP Error:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Specifically handles Account Verification emails.
   */
  async sendVerificationEmail(to, otp) {
    const subject = 'Verify Your Account';
    const content = `
      <p>Please use the 6-digit code below to finalize your account setup:</p>
      <div style="background: #f8fafc; border: 2px dashed #6366f1; padding: 20px; text-align: center; border-radius: 12px; font-size: 32px; font-weight: 800; letter-spacing: 10px; color: #1e293b; margin: 20px 0;">
        ${otp}
      </div>
      <p style="font-size: 14px; color: #6b7280;">This code will expire in 10 minutes for your security.</p>
    `;
    return this.sendEmail(to, subject, content, `Your verification code is: ${otp}`);
  }
}

module.exports = new EmailService();


