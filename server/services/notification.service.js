/**
 * Notification Service
 * Orchestrates multi-channel communication (Email, SMS, etc.)
 * Provides a unified interface for sending alerts, OTPs, and system messages.
 */

const emailService = require('./email.service');

class NotificationService {
  /**
   * Send a unified notification across multiple channels.
   * 
   * @param {string} to - Recipient contact info (Email address or Phone number).
   * @param {Object} options - Configuration for the notification.
   * @param {boolean} options.email - Whether to send an email.
   * @param {boolean} options.sms - Whether to send an SMS.
   * @param {string} options.subject - Email subject line.
   * @param {string} options.message - Body content for SMS/Generic Email.
   * @param {string} options.otp - If provided, sends a specific OTP verification template.
   * @returns {Promise<{email: object|null, sms: object|null}>} Delivery results for each channel.
   */
  async send(to, options = { email: true, sms: false, subject: 'Notification', message: 'You have a message', otp: null }) {
    const results = { email: null, sms: null };

    // Handle Email Dispatch
    if (options.email) {
      if (options.otp) {
        // Use specialized verification template if OTP is present
        results.email = await emailService.sendVerificationEmail(to, options.otp);
      } else {
        // Fallback to generic email format
        results.email = await emailService.sendEmail(to, options.subject, `<p>${options.message}</p>`, options.message);
      }
    }

    // Handle SMS Dispatch (Mock Implementation)
    if (options.sms) {
      /**
       * Integration Point:
       * Replace this block with a provider like Twilio, MessageBird, or AWS SNS.
       */
      console.log(`[SMS MOCK] To: ${to}, Message: ${options.message || options.otp}`);
      results.sms = { success: true, message: 'SMS Sent (Mocked)' };
    }

    return results;
  }
}

module.exports = new NotificationService();

