/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */

import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { organization } from 'better-auth/plugins';
import { db } from './src/db';
import * as schema from './auth-schema';
import { bearer } from 'better-auth/plugins';

import { sendCustomInvitationEmail } from './src/email/send-invite';
import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    organization({
      invitations: {
        expiresIn: 7 * 24 * 60 * 60, // 7 days
      },
      organizationHooks: {
        // Auto-make creator the owner
        afterCreateOrganization: async ({ organization, user }) => {
          await db.insert(schema.member).values({
            id: crypto.randomUUID(),
            organizationId: organization.id,
            userId: user.id,
            role: 'owner',
            createdAt: new Date(),
          });
        },
        // After creating an invitation - send email
        afterCreateInvitation: async ({
          invitation,
          inviter,
          organization,
        }) => {
          await sendCustomInvitationEmail({
            email: invitation.email,
            invitedByName: inviter.name,
            invitedByEmail: inviter.email,
            organizationName: organization.name,
            inviteId: invitation.id,
          });
        },
      },
    }),
    bearer(),
  ],
});

export type Auth = typeof auth;
