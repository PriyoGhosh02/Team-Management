import nodemailer, { Transporter } from 'nodemailer';
import { env } from '../config/env';
import { logger } from '../config/logger';

export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
}

class EmailService {
  private transporter: Transporter;
  private sentEmails: OutgoingEmail[] = [];

  constructor() {
    if (env.SMTP_HOST) {
      this.transporter = nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: env.SMTP_USER
          ? {
              user: env.SMTP_USER,
              pass: env.SMTP_PASS,
            }
          : undefined,
      });
    } else {
      this.transporter = nodemailer.createTransport({
        jsonTransport: true,
      });
    }
  }

  async send(email: OutgoingEmail): Promise<void> {
    if (env.NODE_ENV === 'test') {
      this.sentEmails.push(email);
    }

    try {
      const info = await this.transporter.sendMail({
        from: env.EMAIL_FROM,
        to: email.to,
        subject: email.subject,
        html: email.html,
        text: email.text,
      });

      if (!env.SMTP_HOST && env.NODE_ENV !== 'test') {
        logger.info(
          { to: email.to, subject: email.subject, previewText: email.text },
          'Email dispatched via dev JSON transport (configure SMTP_HOST for real delivery)'
        );
      } else {
        logger.debug({ messageId: info.messageId, to: email.to }, 'Email sent');
      }
    } catch (err) {
      logger.error({ err, to: email.to, subject: email.subject }, 'Failed to dispatch email');
      if (env.NODE_ENV === 'production') {
        throw err;
      }
    }
  }

  getTestEmails(): OutgoingEmail[] {
    return this.sentEmails;
  }

  clearTestEmails(): void {
    this.sentEmails = [];
  }

  async sendVerificationEmail(to: string, name: string, token: string): Promise<void> {
    const url = `${env.APP_URL}/verify-email?token=${encodeURIComponent(token)}`;
    await this.send({
      to,
      subject: 'Verify your WorkSphere email address',
      text: `Hi ${name},\n\nVerify your WorkSphere email address by visiting:\n${url}\n\nThis link expires in 24 hours.`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;">
          <h2 style="margin:0 0 12px;">Verify your email address</h2>
          <p>Hi ${escapeHtml(name)},</p>
          <p>Thanks for joining WorkSphere. Click below to verify your email address:</p>
          <p style="margin:24px 0;">
            <a href="${url}" style="background:#4f46e5;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block;">
              Verify Email
            </a>
          </p>
          <p style="color:#64748b;font-size:13px;">Or copy this link: ${url}</p>
        </div>
      `,
    });
  }

  async sendPasswordResetEmail(to: string, name: string, token: string): Promise<void> {
    const url = `${env.APP_URL}/reset-password?token=${encodeURIComponent(token)}`;
    await this.send({
      to,
      subject: 'Reset your WorkSphere password',
      text: `Hi ${name},\n\nReset your password by visiting:\n${url}\n\nThis link expires in 1 hour. If you did not request this, ignore this email.`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;">
          <h2 style="margin:0 0 12px;">Reset your password</h2>
          <p>Hi ${escapeHtml(name)},</p>
          <p>We received a request to reset your WorkSphere password. Click below to set a new password:</p>
          <p style="margin:24px 0;">
            <a href="${url}" style="background:#4f46e5;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block;">
              Reset Password
            </a>
          </p>
          <p style="color:#64748b;font-size:13px;">This link expires in 1 hour. Link: ${url}</p>
        </div>
      `,
    });
  }

  async sendInvitationEmail(params: {
    to: string;
    organizationName: string;
    inviterName: string;
    roleLabel: string;
    token: string;
  }): Promise<void> {
    const url = `${env.APP_URL}/invitations/accept?token=${encodeURIComponent(params.token)}`;
    await this.send({
      to: params.to,
      subject: `${params.inviterName} invited you to ${params.organizationName} on WorkSphere`,
      text: `Hi,\n\n${params.inviterName} invited you to join ${params.organizationName} as ${params.roleLabel}.\n\nAccept the invitation here:\n${url}`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;">
          <h2 style="margin:0 0 12px;">You're invited to ${escapeHtml(params.organizationName)}</h2>
          <p><strong>${escapeHtml(params.inviterName)}</strong> invited you to collaborate as <strong>${escapeHtml(params.roleLabel)}</strong>.</p>
          <p style="margin:24px 0;">
            <a href="${url}" style="background:#4f46e5;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block;">
              Accept Invitation
            </a>
          </p>
          <p style="color:#64748b;font-size:13px;">Or paste this link in your browser: ${url}</p>
        </div>
      `,
    });
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const emailService = new EmailService();
