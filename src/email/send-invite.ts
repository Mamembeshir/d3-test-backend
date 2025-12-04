import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendCustomInvitationEmail({
  email,
  invitedByName,
  invitedByEmail,
  organizationName,
  inviteId,
}: {
  email: string;
  invitedByName: string;
  invitedByEmail: string;
  organizationName: string;
  inviteId: string;
}) {
  const baseUrl = process.env.BETTER_AUTH_URL || 'http://localhost:3000';
  const inviteLink = `${baseUrl}/accept-invite/${inviteId}`;

  console.log('Sending invite email...');
  console.log('EMAIL_FROM:', process.env.EMAIL_FROM);
  console.log('To:', email);

  try {
    const result = await resend.emails.send({
      from: 'onboarding@resend.dev',
      replyTo: invitedByEmail,
      to: email,
      subject: `Invitation to join ${organizationName}`,
      html: `
        <h2>You're invited to join ${organizationName}</h2>
        <p>Invited by <b>${invitedByName}</b></p>
        <a href="${inviteLink}" 
          style="padding:10px 14px;background:#4F46E5;color:#fff;border-radius:6px;text-decoration:none;">
          Accept Invitation
        </a>
      `,
    });
    console.log('Resend result:', result);
    return result;
  } catch (error) {
    console.error('Resend error:', error);
    throw error;
  }
}
