/**
 * Email Controller
 * Exposes API endpoints for sending emails manually or via system triggers.
 */

const emailService = require('../services/email.service');

class EmailController {
  /**
   * HTTP Handler for sending generic emails.
   * Expects JSON body: { to: string, subject: string, message: string }
   */
  async sendEmail(req, res) {
    const { to, subject, message } = req.body;

    // Basic Input Validation
    if (!to || !subject || !message) {
      return res.status(400).json({ 
        message: 'Target email, subject, and message are required' 
      });
    }

    try {
      /**
       * Call the centralized email service.
       * Wraps the message in a simple Paragraph tag for basic HTML formatting.
       */
      const result = await emailService.sendEmail(to, subject, `<p>${message}</p>`, message);

      if (result.success) {
        res.status(200).json({ 
          message: 'Email sent successfully!', 
          messageId: result.messageId 
        });
      } else {
        res.status(500).json({ 
          message: 'Failed to send email', 
          error: result.error 
        });
      }
    } catch (err) {
      console.error('Email API Error:', err);
      res.status(500).json({ 
        message: 'Internal server error during email dispatch' 
      });
    }
  }
}

// Export a singleton instance
module.exports = new EmailController();

