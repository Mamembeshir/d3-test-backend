// src/email/templates/invitation-email.tsx
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import React from 'react';

interface InvitationEmailProps {
  organizationName: string;
  inviterName: string;
  invitationLink: string;
}

export default function InvitationEmail({
  organizationName,
  inviterName,
  invitationLink,
}: InvitationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>You've been invited to join {organizationName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Join {organizationName}</Heading>
          <Text style={text}>
            {inviterName} has invited you to join {organizationName} on Our
            Platform.
          </Text>
          <Section style={buttonContainer}>
            <Button href={invitationLink} style={button}>
              Accept Invitation
            </Button>
          </Section>
          <Text style={footer}>This invitation will expire in 7 days.</Text>
        </Container>
      </Body>
    </Html>
  );
}

// Reuse the same styles from verify-email.tsx
const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' };
const container = {
  padding: '32px',
  backgroundColor: '#ffffff',
  borderRadius: '8px',
};
const h1 = { fontSize: '24px', marginBottom: '16px' };
const text = { fontSize: '16px', lineHeight: '24px' };
const buttonContainer = { textAlign: 'center' as const, margin: '32px 0' };
const button = {
  backgroundColor: '#2563eb',
  color: '#ffffff',
  padding: '12px 24px',
  borderRadius: '6px',
  fontWeight: 'bold' as const,
};
const footer = { fontSize: '12px', color: '#6b7280', marginTop: '32px' };
