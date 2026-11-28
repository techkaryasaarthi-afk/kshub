import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM || 'KS Hub <onboarding@resend.dev>';

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export class EmailService {
  /**
   * Send 6-digit OTP Email via Resend
   */
  static async sendOtpEmail(email: string, otp: string, recipientName?: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
    if (!resend) {
      console.warn('⚠️ [EmailService] RESEND_API_KEY is not configured in backend/.env. Email not dispatched to:', email);
      return { success: false, error: 'RESEND_API_KEY missing' };
    }

    const displayName = recipientName || email.split('@')[0];

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your KS Hub Verification Code</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f3f4f6; padding: 30px 15px;">
          <tr>
            <td align="center">
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 520px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.06); border: 1px solid #e5e7eb;">
                <!-- Header -->
                <tr>
                  <td style="background-color: #0B2545; padding: 28px 32px; text-align: center;">
                    <div style="display: inline-block;">
                      <span style="font-size: 26px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px;">KS</span>
                      <span style="font-size: 26px; font-weight: 900; color: #D9A62E; margin-left: 2px;">Hub</span>
                    </div>
                    <div style="font-size: 11px; color: #94a3b8; margin-top: 4px; text-transform: uppercase; letter-spacing: 1px;">Karya Saarthi Marketplace</div>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 36px 32px;">
                    <h2 style="margin: 0 0 12px; font-size: 20px; font-weight: 800; color: #0B2545;">Verify Your Email Address</h2>
                    <p style="margin: 0 0 24px; font-size: 14px; color: #4b5563; line-height: 1.6;">
                      Hello <strong>${displayName}</strong>,<br>
                      Use the 6-digit verification code below to securely sign in or complete your registration on KS Hub:
                    </p>

                    <!-- OTP Box -->
                    <div style="background-color: #f8fafc; border: 2px dashed #0E9E83; border-radius: 14px; padding: 20px; text-align: center; margin: 24px 0;">
                      <span style="font-size: 34px; font-weight: 900; letter-spacing: 8px; color: #0B2545; font-family: monospace;">${otp}</span>
                      <div style="font-size: 12px; color: #0E9E83; font-weight: 600; margin-top: 8px;">Valid for 10 minutes only</div>
                    </div>

                    <p style="margin: 0 0 16px; font-size: 12px; color: #6b7280; line-height: 1.5;">
                      Security Tip: Never share this code with anyone. Karya Saarthi representatives will never ask for your verification code.
                    </p>

                    <div style="border-top: 1px solid #f1f5f9; padding-top: 20px; margin-top: 24px;">
                      <p style="margin: 0; font-size: 11px; color: #9ca3af;">
                        If you did not request this verification code, someone may have entered your email by mistake. You can safely ignore this email.
                      </p>
                    </div>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 18px 32px; text-align: center; border-top: 1px solid #f1f5f9;">
                    <p style="margin: 0; font-size: 11px; color: #9ca3af;">
                      © ${new Date().getFullYear()} Karya Saarthi Hub. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    try {
      const response = await resend.emails.send({
        from: emailFrom,
        to: email,
        subject: `Your KS Hub Verification Code: ${otp}`,
        html: htmlContent,
      });

      if (response.error) {
        console.error('❌ [Resend Error]:', response.error);
        return { success: false, error: response.error.message };
      }

      console.info('✅ [Resend] OTP email successfully sent to %s (id: %s)', email, response.data?.id);
      return { success: true, messageId: response.data?.id };
    } catch (err: any) {
      console.error('❌ [Resend Exception]:', err.message);
      return { success: false, error: err.message };
    }
  }

  /**
   * Send Order Confirmation & Invoice notification
   */
  static async sendOrderSuccessEmail(email: string, orderNumber: string, totalAmount: number, projectTitle: string): Promise<void> {
    if (!resend) return;

    try {
      await resend.emails.send({
        from: emailFrom,
        to: email,
        subject: `Order Confirmed: ${orderNumber} - KS Hub`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #111;">
            <h2>Thank you for your purchase on KS Hub!</h2>
            <p>Your order <strong>${orderNumber}</strong> has been successfully confirmed.</p>
            <p><strong>Deliverable:</strong> ${projectTitle}</p>
            <p><strong>Total Paid:</strong> ₹${totalAmount}</p>
            <p>Your download is now active on your KS Hub Dashboard.</p>
          </div>
        `,
      });
    } catch (err: any) {
      console.warn('[Resend] Order email notice:', err.message);
    }
  }
}
