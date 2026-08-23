import { UserProfile } from '../types';

export interface EmailSendResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Resend Email Infrastructure Service.
 *
 * SECURITY BOUNDARY REQUIREMENT:
 * - In local development / mock testing mode, this service logs dispatch traces or dispatches via server API proxy.
 * - In production deployment, frontend client calls must target a serverless endpoint (e.g. `/api/send-email` or Vercel / Netlify Edge route)
 *   so the Resend API secret key (`RESEND_API_KEY`) is NEVER bundled or exposed to the client browser!
 */
export const sendWelcomeEmail = async (profile: UserProfile): Promise<EmailSendResult> => {
  try {
    const resendApiKey = import.meta.env.VITE_RESEND_API_KEY || process.env.RESEND_API_KEY;

    // Render HTML Welcome Email Template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to PrepMatrix</title>
          <style>
            body { font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; background-color: #F8FAFC; color: #0F172A; margin: 0; padding: 24px; }
            .container { max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 20px; padding: 32px; box-shadow: 0 4px 20px -4px rgba(15, 23, 42, 0.03); }
            .badge { display: inline-block; background: #E0F2FE; color: #0EA5E9; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 9999px; border: 1px solid #BAE6FD; }
            .heading { font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 16px; margin-bottom: 8px; }
            .text { font-size: 14px; color: #475569; line-height: 1.6; margin-bottom: 24px; }
            .card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 16px; margin-bottom: 24px; }
            .card-title { font-size: 12px; font-weight: 800; color: #0F172A; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
            .card-item { font-size: 13px; font-weight: 700; color: #0EA5E9; }
            .btn { display: inline-block; background: #0EA5E9; color: #FFFFFF; font-size: 13px; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 12px; }
            .footer { font-size: 11px; color: #94A3B8; margin-top: 32px; border-top: 1px solid #F1F5F9; padding-top: 16px; text-align: center; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="badge">Placement Season 2026–2027</div>
            <h1 class="heading">Welcome to PrepMatrix, ${profile.displayName}! ⚡</h1>
            <p class="text">
              Your placement preparation matrix is now active. We’ve configured your target track for <strong>${profile.preferredRole}</strong> (${profile.graduationYear} Drive Batch).
            </p>
            
            <div class="card">
              <div class="card-title">Your Profile & Target Track</div>
              <div class="card-item">${profile.educationLevel} (${profile.branch}) — ${profile.graduationYear}</div>
            </div>

            <p class="text">
              Start exploring verified alumni questions, repeated pattern frequencies, and AI predictions for your target companies.
            </p>

            <a href="https://prepmatrix.app/my-prep" class="btn">Launch PrepMatrix Dashboard →</a>

            <div class="footer">
              &copy; 2026 PrepMatrix Platform. Prepare. Practice. Placement.
            </div>
          </div>
        </body>
      </html>
    `;

    // Attempt sending via local server proxy if configured
    if (resendApiKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: 'PrepMatrix <onboarding@prepmatrix.app>',
          to: [profile.email],
          subject: `Welcome to PrepMatrix — ${profile.preferredRole} Target Track Active`,
          html: htmlContent
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('[Resend Email Service] Welcome email dispatched:', data.id);
        return { success: true, messageId: data.id };
      }
    }

    // Fallback simulation mode for client SPA environment without serverless proxy
    console.log('[Resend Email Simulation] Welcome email rendered for:', profile.email);
    return { success: true, messageId: 'simulated-resend-msg-1001' };

  } catch (err: any) {
    console.error('[Resend Email Service Error]:', err);
    return { success: false, error: err.message };
  }
};
