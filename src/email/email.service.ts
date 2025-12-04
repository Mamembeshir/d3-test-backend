import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend = new Resend(process.env.RESEND_API_KEY);

  async sendOrganizationInvitation({
    email,
    invitedByUsername,
    invitedByEmail,
    teamName,
    inviteLink,
  }: {
    email: string;
    invitedByUsername: string;
    invitedByEmail: string;
    teamName: string;
    inviteLink: string;
  }) {
    return await this.resend.emails.send({
      from: `Team ${teamName} <${invitedByEmail}>`,
      to: email,
      subject: `You're invited to join ${teamName}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding:20px;">
          <h2>Invitation to join ${teamName}</h2>
          <p><strong>${invitedByUsername}</strong> has invited you to join the organization.</p>
          <a 
            href="${inviteLink}" 
            style="background:#4F46E5;color:#fff;padding:10px 16px;
            text-decoration:none;border-radius:6px;font-weight:600;"
          >Accept Invitation</a>
          <br /><br />
          <small>Sent by ${invitedByUsername} (${invitedByEmail})</small>
        </div>
      `,
    });
  }
}
